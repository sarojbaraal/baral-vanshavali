-- One convention for "name not known": "(नाम थाहा छैन) <थर>". Replaces the mixed "-----", "__" and "<… छोरी/पत्नी>" placeholders.
-- The surname stays the last word, so surname_of()/surnameOf() and search keep working; the relation that "<अर्जुन छोरी>"
-- hinted at is already in father_id / mother_id / spouse_id. The two wives of चन्द्र प्रसाद निरौला keep an order marker (१ / २).
-- Old names are saved in names_backup_20261208 first (the people_audit trigger also logs every update).
create table if not exists public.names_backup_20261208 (person_id uuid primary key, old_name text not null, taken_at timestamptz not null default now());
alter table public.names_backup_20261208 enable row level security;
revoke all on public.names_backup_20261208 from anon, authenticated;

do $mig$
declare n int; m int;
begin
  insert into names_backup_20261208(person_id, old_name)
    select id, name from people where name ~ '^[-_<]' on conflict do nothing;
  get diagnostics n = row_count;
  update people set name =
      case
        when name like '<१ %पत्नी>%' then '(नाम थाहा छैन-१) ' || regexp_replace(trim(name), '^.*\s', '')
        when name like '<२ %पत्नी>%' then '(नाम थाहा छैन-२) ' || regexp_replace(trim(name), '^.*\s', '')
        else '(नाम थाहा छैन) ' || regexp_replace(trim(name), '^.*\s', '')
      end
    where name ~ '^[-_<]' and name !~ '^\(नाम थाहा छैन';
  get diagnostics m = row_count;
  assert m = n, format('backed up %s but renamed %s', n, m);
  assert not exists (select 1 from people where name ~ '^[-_<]'), 'placeholder names remain';
end $mig$;
