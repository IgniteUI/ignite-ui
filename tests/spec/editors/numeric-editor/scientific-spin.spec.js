// igNumericEditor: spinning an empty editor in scientific format by a spinDelta of its options.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';

await loadEditors();

describe('igNumericEditor scientificFormat and the spin buttons', () => {
    // Bug 209912: the value an empty editor spun to was not shown in the scientific format.
    it('spins an empty editor down by spinDelta 10 to -10, shown in E-notation', async () => {
        const editor = createEditor('igNumericEditor', { scientificFormat: 'E', spinDelta: 10, buttonType: 'spin' });

        await editor.spinDown();

        expect(editor.value()).toBe(-10);
        expect(editor.text()).toBe('-1E1');
        expect(editor.focused()).toBe(false);
    });
});
