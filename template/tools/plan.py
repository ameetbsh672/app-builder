#!/usr/bin/env python3
"""Write MILESTONES.md, the TASK files and PROGRESS.md from one outline.  Usage: plan.py outline.md

# M1 Core loop | done when a user can check off a habit
## Setup and shell
goal: ...
steps: ...; ...
accept: ...; ...
tests: ...
screens: home
"""
import pathlib, re, sys

blocks = re.split(r'^# (M\d+) (.+)$', pathlib.Path(sys.argv[1]).read_text(), flags=re.M)[1:]
if not blocks: sys.exit('no "# M1 Title | done criteria" headings found')
if pathlib.Path('PROGRESS.md').exists(): sys.exit('PROGRESS.md exists: edit the task files directly')
plan = []
for mid, head, body in zip(blocks[::3], blocks[1::3], blocks[2::3]):
    title, _, done = (p.strip() for p in head.partition('|'))
    tasks = []
    for chunk in re.split(r'^## ', body, flags=re.M)[1:]:
        name, _, rest = chunk.partition('\n')
        fields = dict(re.findall(r'^(goal|steps|accept|tests|screens):\s*(.+)$', rest, flags=re.M))
        missing = {'goal', 'steps', 'accept', 'tests', 'screens'} - fields.keys()
        if missing: sys.exit(f'{mid} "{name}": missing {", ".join(sorted(missing))}')
        tasks.append((name.strip(), fields))
    if len(tasks) != 5: sys.exit(f'{mid} has {len(tasks)} tasks, needs exactly 5')
    plan.append((mid, title, done, tasks))

bullets = lambda s: ''.join(f'- {p.strip()}\n' for p in s.split(';') if p.strip())
milestones, rows = '# Milestones\n', ''
for mid, title, done, tasks in plan:
    pathlib.Path('milestones', mid).mkdir(parents=True, exist_ok=True)
    milestones += f'\n## {mid}: {title}\nDone when: {done}\n\n'
    for n, (name, f) in enumerate(tasks, 1):
        pathlib.Path('milestones', mid, f'TASK{n}.md').write_text(
            f'# {mid}/TASK{n}: {name}\n\n## Goal\n{f["goal"]}\n\n## Steps\n{bullets(f["steps"])}\n'
            f'## Acceptance\n{bullets(f["accept"])}\n## Tests\n{bullets(f["tests"])}\n## Screens\n{f["screens"]}\n')
        milestones += f'{n}. {name}\n'
        rows += f'| {mid}/TASK{n} | {name} | todo | |\n'
pathlib.Path('MILESTONES.md').write_text(milestones)
pathlib.Path('PROGRESS.md').write_text(f'# Progress\n\nNext: {plan[0][0]}/TASK1\n\n| Task | Name | Status | Commit |\n|---|---|---|---|\n{rows}\n## Log\n')
print(f'{len(plan)} milestones, {5 * len(plan)} tasks written')
