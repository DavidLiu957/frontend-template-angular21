const fs = require('fs');
const path = require('path');

const targetFile = path.join(
  __dirname,
  '..',
  'node_modules',
  '@nebular',
  'theme',
  'fesm2022',
  'nebular-theme.mjs'
);

if (!fs.existsSync(targetFile)) {
  process.exit(0);
}

const brokenImport =
  "import { _VIEW_REPEATER_STRATEGY, _DisposeViewRepeaterStrategy } from '@angular/cdk/collections';";

const shimCode = `import { InjectionToken as _NbViewRepeaterToken } from '@angular/core';
const _VIEW_REPEATER_STRATEGY = new _NbViewRepeaterToken('_VIEW_REPEATER_STRATEGY');
class _DisposeViewRepeaterStrategy {
  applyChanges(changes, viewContainerRef, itemContextFactory, itemValueResolver, itemViewChanged) {
    changes.forEachOperation((record, adjustedPreviousIndex, currentIndex) => {
      if (record.previousIndex == null) {
        const ctx = itemContextFactory(record, adjustedPreviousIndex, currentIndex);
        const view = viewContainerRef.createEmbeddedView(ctx.templateRef, ctx.context, currentIndex);
        if (itemViewChanged) itemViewChanged({ context: view.context, operation: 0, record });
      } else if (currentIndex == null) {
        viewContainerRef.remove(adjustedPreviousIndex);
        if (itemViewChanged) itemViewChanged({ operation: 2, record });
      } else {
        const view = viewContainerRef.get(adjustedPreviousIndex);
        viewContainerRef.move(view, currentIndex);
        if (itemViewChanged) itemViewChanged({ context: view.context, operation: 1, record });
      }
    });
  }
  detach() {}
}`;

let content = fs.readFileSync(targetFile, 'utf8');
if (content.includes(brokenImport)) {
  content = content.replace(brokenImport, shimCode);
  fs.writeFileSync(targetFile, content, 'utf8');
  console.log('Patched @nebular/theme _VIEW_REPEATER_STRATEGY successfully.');
}