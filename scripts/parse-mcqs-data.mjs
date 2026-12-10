import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const inputDirectory = path.join(root, "mcqs-data");
const expectedFiles = [
  "psca_pco_nts_practice_test_bank_set_1_250_mcqs.md",
  "psca_pco_nts_practice_test_bank_set_2_250_mcqs.md",
  "psca_pco_nts_practice_test_bank_set_3_250_mcqs.md",
  "psca_pco_nts_practice_test_bank_set_4_250_mcqs.md",
  "psca_pco_nts_practice_test_bank_set_5_easy_authentic_nts_paper.md",
];
const sectionSubjects = {
  A: "Information Technology & Telecom",
  B: "Basic Computer Knowledge & MS Office",
  C: "English",
  D: "Artificial Intelligence",
  E: "Data Sciences",
  F: "General Knowledge",
};
const questionHeading = /^\*\*Q(\d+)\.\*\*\s*(.*)$/;
const optionKeys = ["A", "B", "C", "D"];
const existingTypingParagraphs = [
  {
    id: 1,
    title: "Control Room Communications",
    body: "A reliable communications network is essential for public safety. Control room operators receive reports, record accurate details, and dispatch the nearest available unit. Clear messages reduce confusion and help officers make timely decisions. Every communication must be handled calmly, professionally, and with respect for privacy. When a caller describes an emergency, the operator should confirm the location, identify any immediate danger, and keep the caller focused on useful information. Field units should acknowledge instructions and report important changes through approved radio procedures. Supervisors review incident logs to ensure that actions are recorded in the right order. Regular practice helps every member of the team remain prepared when the workload increases.",
  },
  {
    id: 2,
    title: "Emergency Call Handling",
    body: "During an emergency, the caller should provide the location, nature of the incident, and any immediate risks. The operator should listen carefully, confirm important details, and keep the caller informed. Dispatch staff must use approved procedures and share information only with personnel who need it to respond. A calm voice can help a distressed person explain what has happened. The operator should avoid making assumptions and should repeat critical details when necessary. If a situation changes, the updated information must reach the responding unit without delay. Accurate records support coordination between the control room, field officers, and other public services. Each call deserves attention, clear communication, and a professional response.",
  },
  {
    id: 3,
    title: "Radio Network Reliability",
    body: "Police communication systems connect field units with command centres across a wide area. Radio repeaters can improve coverage, while backup power and alternate links help maintain service during an outage. Regular testing, careful maintenance, and accurate incident logs support dependable operations. Technical staff monitor equipment and investigate unusual noise, weak signals, or repeated connection failures. A planned maintenance schedule can identify worn components before they interrupt service. Operators should report faults as soon as they notice them and follow instructions for switching to a backup channel. Reliable equipment is important, but disciplined procedures and clear teamwork are equally necessary for safe and timely communication.",
  },
  {
    id: 4,
    title: "Professional Radio Procedure",
    body: "A professional communication officer speaks clearly and remains composed under pressure. Short, precise messages are easier to understand over a radio channel. Operators should avoid unnecessary transmissions, acknowledge instructions, and report any equipment fault to the supervisor without delay. Before sending a message, the officer should check the channel and organize the most important facts. Names, locations, and numbers must be pronounced carefully so that the receiving unit can record them correctly. If a message is not understood, the operator should request clarification rather than guess. Courtesy and patience help keep a busy channel useful for everyone who depends on it.",
  },
  {
    id: 5,
    title: "Information Protection",
    body: "Protecting information is part of every communication task. Staff should verify a request before sharing sensitive details and should follow retention rules for recordings and reports. Strong passwords, controlled access, and prompt incident reporting help safeguard the systems used by public services. A computer should be locked when its operator leaves the desk, and confidential documents should not be left in public areas. Employees must use approved channels for work and should report suspicious messages to the appropriate supervisor. Good security depends on consistent habits as well as technical safeguards. Each person has a responsibility to protect the information entrusted to the organization.",
  },
  {
    id: 6,
    title: "Clear Dispatch Records",
    body: "Accurate records help emergency teams understand what happened and what actions were taken. A dispatcher should enter the time, location, caller details, and response unit carefully. If new information arrives, the log should be updated promptly so that every authorized team member sees the same facts. Clear notes can prevent repeated questions and reduce delays when responsibility passes to another officer. Records must remain objective and should not include unsupported guesses. Supervisors can use complete logs to review service quality, identify equipment problems, and improve procedures. Protecting these records is essential because they may contain personal or sensitive information.",
  },
  {
    id: 7,
    title: "Working as One Team",
    body: "Public safety depends on cooperation between control room staff, field officers, technical teams, and community services. Each group has a different responsibility, but reliable communication connects their work. Operators should acknowledge messages, confirm key instructions, and share updates through authorized channels. Field units should report changing conditions so that command staff can coordinate resources. Technical personnel help keep communication equipment ready through inspection and maintenance. During a busy incident, respectful language and concise updates help everyone focus on priorities. A well prepared team practices its procedures before an emergency and reviews its response afterward to learn what can be improved.",
  },
  {
    id: 8,
    title: "Preparedness and Service",
    body: "Preparedness allows communication officers to respond calmly when several requests arrive at once. Staff should know how to use radio equipment, follow escalation procedures, and locate current contact information. Regular exercises can reveal gaps in training or backup arrangements before they affect public service. Operators should keep messages brief, confirm unclear details, and tell a supervisor when a serious concern needs attention. Equipment should be checked at the start of a shift, and faults must be recorded for repair. Consistent preparation supports accurate dispatch, protects confidential information, and helps emergency responders reach people who need assistance.",
  },
];
const typingParagraphs = [
  {
    id: 1,
    title: "Clear and Helpful Communication",
    body: "A communication officer listens carefully, records accurate information, and shares updates with the right team. Clear notes help staff respond without delay. During a busy shift, a calm voice and careful attention can make each conversation more useful. Good preparation helps every officer provide respectful service to the public.",
  },
  {
    id: 2,
    title: "Practice and Preparation",
    body: "Regular practice helps candidates improve their computer skills, typing speed, and confidence. A good study plan includes short sessions, careful review, and enough time to rest. Candidates should read each question fully before choosing an answer. Consistent effort builds knowledge and prepares learners for a timed examination.",
  },
  ...existingTypingParagraphs.map((paragraph) => ({
    ...paragraph,
    id: paragraph.id + 2,
  })),
];

function cleanMarkdown(value) {
  return value
    .replace(/\*\*/g, "")
    .replace(/`/g, "")
    .replace(/\$\s*([^$]+?)\s*\$/g, "$1")
    .replace(/\\(?:text|mathrm|mathbf)\{([^{}]*)\}/g, "$1")
    .replace(/\\approx\b/g, "approximately")
    .replace(/\\times\b/g, "×")
    .replace(/\\rightarrow\b/g, "→")
    .trim();
}

function normalized(value) {
  return value
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[`$*_{}\\]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function fingerprint(question) {
  const prompt = normalized(question.question);
  const options = question.options.map(normalized).sort().join("|");
  return `${prompt}::${options}`;
}

async function parseFile(filename, sourceSet) {
  const markdown = await readFile(filename, "utf8");
  const parsed = [];
  let section = "";
  let current;

  const finishQuestion = () => {
    if (!current) return;
    if (!current.question || optionKeys.some((key) => !current.options[key])) {
      throw new Error(`${path.basename(filename)}: Q${current.id} is missing text/options`);
    }
    if (!Number.isInteger(current.correctAnswer)) {
      throw new Error(`${path.basename(filename)}: Q${current.id} has no valid answer key`);
    }
    parsed.push({
      id: current.id,
      question: current.question,
      options: optionKeys.map((key) => current.options[key]),
      correctAnswer: current.correctAnswer,
      explanation: current.explanation,
      subject: sectionSubjects[current.section],
      sourceSet,
    });
  };

  for (const line of markdown.split(/\r?\n/)) {
    const sectionHeading = line.match(/^##\s+Section\s+([A-F])\b/i);
    if (sectionHeading) section = sectionHeading[1].toUpperCase();

    const questionMatch = line.match(questionHeading);
    if (questionMatch) {
      finishQuestion();
      current = {
        id: Number(questionMatch[1]),
        question: cleanMarkdown(questionMatch[2]),
        section,
        options: {},
        correctAnswer: undefined,
        explanation: "",
      };
      continue;
    }
    if (!current) continue;

    const optionMatch = line.match(/^\s*[-*]\s*([A-D])\)\s*(.+)$/);
    if (optionMatch) {
      current.options[optionMatch[1]] = cleanMarkdown(optionMatch[2]);
      continue;
    }
    const answerMatch = line.match(/^\s*[-*]\s*\*\*Answer:\*\*\s*([A-D])\b/);
    if (answerMatch) {
      current.correctAnswer = optionKeys.indexOf(answerMatch[1]);
      continue;
    }
    const explanationMatch = line.match(/^\s*[-*]\s*\*\*Explanation:\*\*\s*(.*)$/);
    if (explanationMatch) current.explanation = cleanMarkdown(explanationMatch[1]);
  }
  finishQuestion();
  return parsed;
}

function shuffle(items, initialSeed) {
  const output = [...items];
  let seed = initialSeed >>> 0;
  const random = () => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let value = seed;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
  for (let index = output.length - 1; index > 0; index -= 1) {
    const target = Math.floor(random() * (index + 1));
    [output[index], output[target]] = [output[target], output[index]];
  }
  return output;
}

function sqlString(value) {
  return `'${String(value).replace(/'/g, "''")}'`;
}

const parsedSets = await Promise.all(
  expectedFiles.map((filename, index) =>
    parseFile(path.join(inputDirectory, filename), index + 1),
  ),
);
const rawQuestions = parsedSets.flat();
if (parsedSets.some((set) => set.length !== 250)) {
  throw new Error("Each mcqs-data file must contain exactly 250 parsed MCQs.");
}
if (rawQuestions.length !== 1250) {
  throw new Error(`Expected 1,250 parsed MCQs; found ${rawQuestions.length}.`);
}

const seenIds = new Set();
for (const question of rawQuestions) {
  if (seenIds.has(question.id)) {
    throw new Error(`Duplicate source question ID Q${question.id} found.`);
  }
  seenIds.add(question.id);
}

const existingQuestions = parsedSets.slice(0, 4).flat();
const existingUniqueQuestions = [];
const seenQuestions = new Set();
for (const question of existingQuestions) {
  const key = fingerprint(question);
  if (seenQuestions.has(key)) continue;
  seenQuestions.add(key);
  existingUniqueQuestions.push(question);
}
if (existingUniqueQuestions.length < 960) {
  throw new Error(
    `Only ${existingUniqueQuestions.length} unique questions remain; eight full tests require 960.`,
  );
}

const existingSelectedQuestions = shuffle(existingUniqueQuestions, 20261209).slice(0, 960);
const easyQuestions = shuffle(parsedSets[4], 20261210);
const tests = [
  ...Array.from({ length: 2 }, (_, index) => ({
    id: index + 1,
    title: `Test ${index + 1} - Easy`,
    durationMinutes: 150,
    typingDurationMinutes: 10,
    questionCount: 120,
    questionIds: easyQuestions
      .slice(index * 125, index * 125 + 120)
      .map((question) => question.id),
  })),
  ...Array.from({ length: 8 }, (_, index) => {
    const id = index + 3;
    return {
      id,
      title: `Test ${id} - ${index < 4 ? "Medium" : "Hard"}`,
      durationMinutes: 150,
      typingDurationMinutes: 10,
      questionCount: 120,
      questionIds: existingSelectedQuestions
        .slice(index * 120, (index + 1) * 120)
        .map((question) => question.id),
    };
  }),
];
const assignedIds = new Set(tests.flatMap((test) => test.questionIds));
if (
  tests.length !== 10 ||
  assignedIds.size !== 1200 ||
  tests.some((test) => test.questionIds.length !== test.questionCount)
) {
  throw new Error("Expected 10 tests containing 240 Easy and 960 existing unique questions.");
}

const questionsForFile = rawQuestions.map(
  ({ sourceSet: _sourceSet, ...question }) => question,
);
const testModule = `import type { TestDefinition } from "@/lib/types";\n\nexport const tests: TestDefinition[] = ${JSON.stringify(tests, null, 2)};\nexport const testsById = new Map(tests.map((test) => [test.id, test]));\n`;
await mkdir(path.join(root, "lib"), { recursive: true });
await mkdir(path.join(root, "data"), { recursive: true });
await mkdir(path.join(root, "supabase"), { recursive: true });
await writeFile(
  path.join(root, "lib", "questions.ts"),
  `import "server-only";\nimport type { Question } from "@/lib/types";\n\nexport const questions: Question[] = ${JSON.stringify(questionsForFile, null, 2)};\n`,
);
await writeFile(path.join(root, "lib", "test-definitions.ts"), testModule);
await writeFile(
  path.join(root, "data", "tests.json"),
  `${JSON.stringify({ tests }, null, 2)}\n`,
);
await writeFile(
  path.join(root, "data", "typing-paragraphs.json"),
  `${JSON.stringify(typingParagraphs, null, 2)}\n`,
);

const seedSql = [];
for (const question of rawQuestions) {
  seedSql.push(
    `insert into public.questions_pool (id, source_set, question, options, correct_answer, explanation, subject, is_backup) values (${question.id}, ${question.sourceSet}, ${sqlString(question.question)}, ${sqlString(JSON.stringify(question.options))}::jsonb, ${question.correctAnswer}, ${sqlString(question.explanation)}, ${sqlString(question.subject)}, ${!assignedIds.has(question.id)});`,
  );
}
for (const test of tests) {
  seedSql.push(
    `insert into public.tests (id, title, duration_minutes, question_count) values (${test.id}, ${sqlString(test.title)}, ${test.durationMinutes}, ${test.questionCount});`,
  );
  for (const [index, questionId] of test.questionIds.entries()) {
    seedSql.push(
      `insert into public.test_questions (test_id, question_id, question_order) values (${test.id}, ${questionId}, ${index + 1});`,
    );
  }
}
for (const paragraph of typingParagraphs) {
  seedSql.push(
    `insert into public.typing_paragraphs (id, title, body, is_active) values (${paragraph.id}, ${sqlString(paragraph.title)}, ${sqlString(paragraph.body)}, true);`,
  );
}
await writeFile(path.join(root, "supabase", "seed.sql"), `${seedSql.join("\n")}\n`);

const schemaMigration = [
  "alter table public.questions_pool drop constraint if exists questions_pool_source_set_check;",
  "alter table public.questions_pool add constraint questions_pool_source_set_check check (source_set between 1 and 5);",
  "alter table public.tests drop constraint if exists tests_id_check;",
  "alter table public.tests drop constraint if exists tests_duration_minutes_check;",
  "alter table public.tests add constraint tests_duration_minutes_check check (duration_minutes = 150);",
  "alter table public.tests drop constraint if exists tests_question_count_check;",
  "alter table public.tests add constraint tests_question_count_check check (question_count = 120);",
  "alter table public.test_questions drop constraint if exists test_questions_question_order_check;",
  "alter table public.test_questions add constraint test_questions_question_order_check check (question_order between 1 and 120);",
  "alter table public.typing_paragraphs drop constraint if exists typing_paragraphs_id_check;",
  `do $$
declare
  constraint_row record;
begin
  for constraint_row in
    select conname
    from pg_constraint
    where conrelid = 'public.test_results'::regclass
      and contype = 'c'
      and (pg_get_constraintdef(oid) like '%120%' or pg_get_constraintdef(oid) like '%150%')
  loop
    execute format('alter table public.test_results drop constraint %I', constraint_row.conname);
  end loop;
end $$;`,
  "alter table public.test_results add constraint test_results_mcq_score_check check (mcq_score between 0 and 125);",
  "alter table public.test_results add constraint test_results_total_score_check check (total_score between 0 and 150);",
  "alter table public.test_results add constraint test_results_correct_count_check check (correct_count between 0 and 125);",
  "alter table public.test_results add constraint test_results_wrong_count_check check (wrong_count between 0 and 125);",
  "alter table public.test_results add constraint test_results_question_counts_check check (correct_count + wrong_count between 120 and 125);",
  "alter table public.test_questions drop constraint if exists test_questions_test_id_fkey;",
  "alter table public.test_questions add constraint test_questions_test_id_fkey foreign key (test_id) references public.tests(id) on delete cascade on update cascade;",
  "alter table public.test_results drop constraint if exists test_results_test_id_fkey;",
  "alter table public.test_results add constraint test_results_test_id_fkey foreign key (test_id) references public.tests(id) on update cascade;",
  `do $$
begin
  if exists (select 1 from public.tests) then
    update public.tests set id = id + 10 where id between 1 and 8;
    update public.tests set id = id - 8 where id between 11 and 18;
    update public.typing_paragraphs set id = id + 10 where id between 1 and 8;
    update public.typing_paragraphs set id = id - 8 where id between 11 and 18;
    update public.tests
    set title = case id
      when 3 then 'Test 3 - Medium'
      when 4 then 'Test 4 - Medium'
      when 5 then 'Test 5 - Medium'
      when 6 then 'Test 6 - Medium'
      when 7 then 'Test 7 - Hard'
      when 8 then 'Test 8 - Hard'
      when 9 then 'Test 9 - Hard'
      when 10 then 'Test 10 - Hard'
    end
    where id between 3 and 10;
${parsedSets[4].map((question) =>
    `    insert into public.questions_pool (id, source_set, question, options, correct_answer, explanation, subject, is_backup) values (${question.id}, ${question.sourceSet}, ${sqlString(question.question)}, ${sqlString(JSON.stringify(question.options))}::jsonb, ${question.correctAnswer}, ${sqlString(question.explanation)}, ${sqlString(question.subject)}, false);`,
  ).join("\n")}
${tests.slice(0, 2).map((test) =>
    `    insert into public.tests (id, title, duration_minutes, question_count) values (${test.id}, ${sqlString(test.title)}, ${test.durationMinutes}, ${test.questionCount});`,
  ).join("\n")}
${tests.slice(0, 2).flatMap((test) =>
    test.questionIds.map((questionId, index) =>
      `    insert into public.test_questions (test_id, question_id, question_order) values (${test.id}, ${questionId}, ${index + 1});`,
    ),
  ).join("\n")}
${typingParagraphs.slice(0, 2).map((paragraph) =>
    `    insert into public.typing_paragraphs (id, title, body, is_active) values (${paragraph.id}, ${sqlString(paragraph.title)}, ${sqlString(paragraph.body)}, true);`,
  ).join("\n")}
  end if;
end $$;`,
  "alter table public.tests add constraint tests_id_check check (id between 1 and 10);",
  "alter table public.typing_paragraphs add constraint typing_paragraphs_id_check check (id between 1 and 10);",
];
await writeFile(
  path.join(root, "supabase", "migrations", "202612100001_easy_tests_and_variable_counts.sql"),
  `${schemaMigration.join("\n\n")}\n`,
);
await writeFile(
  path.join(root, "supabase", "migrations", "202612100002_easy_total_excludes_typing.sql"),
  [
    "alter table public.test_results drop constraint if exists test_results_check1;",
    "alter table public.test_results add constraint test_results_total_matches_test_check check (total_score = mcq_score + typing_score);",
    "",
  ].join("\n\n"),
);

console.log(`Parsed ${rawQuestions.length} source MCQs from ${parsedSets.length} files.`);
console.log(`Generated ${tests.length} tests with ${assignedIds.size} unique MCQs.`);
console.log(`Retained ${rawQuestions.length - assignedIds.size} questions as backup.`);
