alter table venues alter column starting_price drop not null;
alter table venues alter column weekday_price drop not null;
alter table venues alter column friday_price drop not null;
alter table venues alter column saturday_price drop not null;
alter table venues alter column sunday_price drop not null;
alter table venues alter column saturday_peak_min drop not null;
alter table venues alter column saturday_peak_max drop not null;
alter table venues alter column saturday_offpeak_min drop not null;
alter table venues alter column saturday_offpeak_max drop not null;
alter table venues alter column min_guests drop not null;
alter table venues alter column max_guests drop not null;
alter table venues alter column included_hours drop not null;
alter table venues alter column byo_alcohol drop not null;
alter table venues alter column byo_catering drop not null;
alter table venues alter column indoor drop not null;
alter table venues alter column outdoor drop not null;
alter table venues alter column contact_email drop not null;
alter table venues alter column contact_phone drop not null;
alter table venues add column if not exists pricing_basis text;

delete from inquiries
where venue_id in (select id from venues where is_sample = true or id like 'sample-%');

delete from checkout_sessions
where venue_id in (select id from venues where is_sample = true or id like 'sample-%');

delete from venues
where is_sample = true or id like 'sample-%';
