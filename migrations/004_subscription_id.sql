alter table checkout_sessions add column if not exists stripe_subscription_id text;
create index if not exists checkout_sessions_subscription_idx on checkout_sessions (stripe_subscription_id);
