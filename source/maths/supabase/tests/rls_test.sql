-- Security tests for the maths_* tables. Run as a superuser after the migration. Raises an error on any failure.
\set ON_ERROR_STOP on
insert into auth.users (id,email,raw_user_meta_data) values
 ('aaaaaaaa-0000-0000-0000-000000000001','a@example.com','{"display_name":"Student A"}'),
 ('bbbbbbbb-0000-0000-0000-000000000002','b@example.com','{}');

-- ===== student A writes in every table =====
set role authenticated;
select set_config('request.jwt.claim.sub','aaaaaaaa-0000-0000-0000-000000000001',false);
insert into maths_objective_progress values ('aaaaaaaa-0000-0000-0000-000000000001','q','1.1.1','done',now());
insert into maths_section_progress (user_id,chapter,section_id,kind) values ('aaaaaaaa-0000-0000-0000-000000000001','q','completing','read');
insert into maths_quiz_results (user_id,chapter,source,answered,correct,total) values ('aaaaaaaa-0000-0000-0000-000000000001','q','hub',5,4,10);
insert into maths_quiz_attempts (user_id,id,chapter,score,total) values ('aaaaaaaa-0000-0000-0000-000000000001','att-0001','all',7,10);
insert into maths_bookmarks (user_id,item_id,label) values ('aaaaaaaa-0000-0000-0000-000000000001','f:disc','Discriminant');
insert into maths_notes values ('aaaaaaaa-0000-0000-0000-000000000001','q','A private note',now());
insert into maths_paper_records (user_id,id,paper,marks_obtained,marks_total,notes) values ('aaaaaaaa-0000-0000-0000-000000000001','pp-0001','9709/12',6,9,'mine');
insert into maths_preferences values ('aaaaaaaa-0000-0000-0000-000000000001','last','"q"',now());

-- A cannot write rows for B (every table)
do $$ declare t text; ok boolean; begin
  foreach t in array array['maths_objective_progress','maths_section_progress','maths_quiz_results','maths_quiz_attempts','maths_bookmarks','maths_notes','maths_paper_records','maths_preferences'] loop
    ok:=false;
    begin
      if t='maths_objective_progress' then insert into maths_objective_progress values ('bbbbbbbb-0000-0000-0000-000000000002','q','1.1.1','done',now());
      elsif t='maths_section_progress' then insert into maths_section_progress (user_id,chapter,section_id,kind) values ('bbbbbbbb-0000-0000-0000-000000000002','q','x','read');
      elsif t='maths_quiz_results' then insert into maths_quiz_results (user_id,chapter,source) values ('bbbbbbbb-0000-0000-0000-000000000002','q','hub');
      elsif t='maths_quiz_attempts' then insert into maths_quiz_attempts (user_id,id,chapter,score,total) values ('bbbbbbbb-0000-0000-0000-000000000002','att-forge','q',1,2);
      elsif t='maths_bookmarks' then insert into maths_bookmarks (user_id,item_id,label) values ('bbbbbbbb-0000-0000-0000-000000000002','x','x');
      elsif t='maths_notes' then insert into maths_notes values ('bbbbbbbb-0000-0000-0000-000000000002','q','forged',now());
      elsif t='maths_paper_records' then insert into maths_paper_records (user_id,id) values ('bbbbbbbb-0000-0000-0000-000000000002','pp-forge');
      else insert into maths_preferences values ('bbbbbbbb-0000-0000-0000-000000000002','last','"x"',now()); end if;
    exception when insufficient_privilege then ok:=true; end;
    assert ok, 'A could insert into '||t||' for B';
  end loop;
end $$;

-- ===== student B sees and changes nothing of A's =====
select set_config('request.jwt.claim.sub','bbbbbbbb-0000-0000-0000-000000000002',false);
insert into maths_notes values ('bbbbbbbb-0000-0000-0000-000000000002','q','B note',now());
do $$ declare t text; n int; begin
  foreach t in array array['maths_objective_progress','maths_section_progress','maths_quiz_results','maths_quiz_attempts','maths_bookmarks','maths_paper_records','maths_preferences'] loop
    execute format('select count(*) from public.%I', t) into n;
    assert n=0, 'B can read A rows in '||t;
    execute format('delete from public.%I', t); get diagnostics n=row_count; assert n=0,'B deleted A rows in '||t;
  end loop;
  select count(*) into n from maths_notes; assert n=1,'B should see only own note';
  update maths_notes set body='hacked' where user_id='aaaaaaaa-0000-0000-0000-000000000001'; get diagnostics n=row_count; assert n=0,'B updated A note';
  update maths_paper_records set marks_obtained=9 where user_id='aaaaaaaa-0000-0000-0000-000000000001'; get diagnostics n=row_count; assert n=0,'B changed A marks';
end $$;
do $$ declare ok boolean:=false; begin
  begin update maths_notes set user_id='aaaaaaaa-0000-0000-0000-000000000001' where user_id='bbbbbbbb-0000-0000-0000-000000000002';
  exception when insufficient_privilege then ok:=true; end; assert ok,'B reassigned a note to A';
end $$;

-- ===== constraints =====
do $$ declare ok boolean:=false; begin
  begin insert into maths_objective_progress values ('bbbbbbbb-0000-0000-0000-000000000002','q','1.1.1','hacker',now()); exception when check_violation then ok:=true; end; assert ok,'bad status accepted';
  ok:=false; begin insert into maths_notes values ('bbbbbbbb-0000-0000-0000-000000000002','BAD CHAPTER','x',now()); exception when check_violation then ok:=true; end; assert ok,'bad chapter format accepted';
  ok:=false; begin insert into maths_objective_progress values ('bbbbbbbb-0000-0000-0000-000000000002','q','abc','done',now()); exception when check_violation then ok:=true; end; assert ok,'bad objective code accepted';
  ok:=false; begin insert into maths_paper_records (user_id,id,marks_obtained,marks_total) values ('bbbbbbbb-0000-0000-0000-000000000002','pp-bad1',10,5); exception when check_violation then ok:=true; end; assert ok,'marks above total accepted';
  ok:=false; begin insert into maths_preferences values ('bbbbbbbb-0000-0000-0000-000000000002','Bad Key!','1',now()); exception when check_violation then ok:=true; end; assert ok,'bad preference key accepted';
  ok:=false; begin insert into maths_notes values ('bbbbbbbb-0000-0000-0000-000000000002','fn',repeat('x',20001),now()); exception when check_violation then ok:=true; end; assert ok,'oversized note accepted';
  insert into maths_notes values ('bbbbbbbb-0000-0000-0000-000000000002','cg','later chapters need no migration',now());
end $$;

-- ===== updated_at is refreshed on update =====
reset role;
do $$ declare before_ts timestamptz; after_ts timestamptz; begin
  update maths_notes set updated_at='2020-01-01' where user_id='bbbbbbbb-0000-0000-0000-000000000002' and chapter='cg';
  select updated_at into before_ts from maths_notes where user_id='bbbbbbbb-0000-0000-0000-000000000002' and chapter='cg';
  assert before_ts > '2021-01-01', 'trigger should overwrite a stale updated_at on update';
end $$;

-- ===== anonymous visitor =====
set role anon;
select set_config('request.jwt.claim.sub','',false);
do $$ declare t text; ok boolean; begin
  foreach t in array array['maths_objective_progress','maths_section_progress','maths_quiz_results','maths_quiz_attempts','maths_bookmarks','maths_notes','maths_paper_records','maths_preferences'] loop
    ok:=false;
    begin execute format('select count(*) from public.%I', t); exception when insufficient_privilege then ok:=true; end;
    assert ok,'anon could read '||t;
  end loop;
end $$;

-- ===== A still has own data; deleting a user removes all their maths rows =====
reset role; set role authenticated;
select set_config('request.jwt.claim.sub','aaaaaaaa-0000-0000-0000-000000000001',false);
do $$ declare n int; begin
  select count(*) into n from maths_objective_progress; assert n=1,'A lost own objective';
end $$;
reset role;
delete from auth.users where id='aaaaaaaa-0000-0000-0000-000000000001';
do $$ begin assert (select count(*) from maths_objective_progress)=0 and (select count(*) from maths_paper_records)=0,'cascade failed'; end $$;
select 'ALL MATHS SECURITY TESTS PASSED' as result;
