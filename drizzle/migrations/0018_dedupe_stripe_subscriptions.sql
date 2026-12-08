ALTER TABLE public.subscriptions DROP CONSTRAINT subscriptions_status_check;
ALTER TABLE public.subscriptions ADD CONSTRAINT subscriptions_status_check CHECK (status = ANY (ARRAY['active','pending','canceled','expired','grace_period','billing_issue','free','duplicate']));

UPDATE public.subscriptions s SET status = 'duplicate', updated_at = now()
FROM (
  SELECT id, row_number() OVER (PARTITION BY stripe_subscription_id ORDER BY created_at) AS rn
  FROM public.subscriptions WHERE stripe_subscription_id IS NOT NULL AND status <> 'duplicate'
) d
WHERE s.id = d.id AND d.rn > 1;

CREATE UNIQUE INDEX subscriptions_stripe_subscription_id_unique
  ON public.subscriptions (stripe_subscription_id)
  WHERE stripe_subscription_id IS NOT NULL AND status <> 'duplicate';