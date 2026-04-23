const { test } = require('playwright/test');

test('inspect world info select2', async ({ page }) => {
  await page.goto('http://localhost:8124', { waitUntil: 'networkidle', timeout: 120000 });
  await page.waitForTimeout(3000);
  const info = await page.evaluate(() => {
    const select = document.querySelector('#world_info');
    const select2 = select?.nextElementSibling;
    const editor = document.querySelector('#world_editor_select');
    return {
      selectMultiple: select?.multiple,
      selectClass: select?.className,
      selectDisplay: select ? getComputedStyle(select).display : null,
      selectHtml: select?.outerHTML,
      select2Class: select2?.className,
      select2Html: select2?.outerHTML,
      editorClass: editor?.className,
      editorHtml: editor?.outerHTML,
    };
  });
  console.log(JSON.stringify(info, null, 2));
});
