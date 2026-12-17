import {expect,test} from '@playwright/test';

test('public dashboard filters, findings, suppression and responsive layout',async({page})=>{
  await page.goto('/dashboard');
  await expect(page.getByRole('heading',{name:'Safety culture dashboard'})).toBeVisible();
  await expect(page.getByText('384',{exact:true}).first()).toBeVisible();
  await expect(page.getByText('62.7%',{exact:true}).first()).toBeVisible();
  await page.getByLabel('Department',{exact:true}).selectOption('Operations');
  await expect(page.getByText('96',{exact:true}).first()).toBeVisible();
  await page.getByLabel('Group',{exact:true}).selectOption('Control operations');
  await page.getByLabel('Team',{exact:true}).selectOption('Control A');
  await expect(page).toHaveURL(/team=Control\+A/);
  await page.getByRole('link',{name:'View all findings'}).click();
  await expect(page).toHaveURL(/findings\?.*team=Control\+A/);
  await page.getByRole('button',{name:'View evidence'}).first().click();
  await expect(page.getByRole('dialog',{name:/./})).toBeVisible();
  await page.keyboard.press('Escape');
  await page.getByLabel('Age band').selectOption('60+');
  await expect(page.getByText('Not enough responses to report this cohort.')).toBeVisible();
  await page.getByRole('button',{name:'Reset filters'}).click();
  await expect(page).toHaveURL(/\/findings$/);
  await page.goto('/dashboard');
  for (const width of [360,768,1440]) {
    await page.setViewportSize({width,height:900});
    await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
  await page.setViewportSize({width:360,height:800});
  await page.getByRole('button',{name:'Open menu'}).click();
  await page.getByRole('dialog').getByRole('link',{name:'Methodology'}).click();
  await expect(page.getByRole('heading',{name:'Methodology',exact:true})).toBeVisible();
});

test('survey completion supports N/A, review and zero network writes',async({page,request})=>{
  const before = await (await request.get('/api/dashboard')).json();
  const posts:string[] = [];
  page.on('request',request=>{if(request.method()==='POST') posts.push(request.url());});
  await page.goto('/survey/demo-2026');
  await page.getByRole('button',{name:'Begin survey'}).click();
  await expect(page.getByRole('alert').filter({hasText:'Confirm that you have read'})).toBeVisible();
  await page.getByRole('checkbox').check();
  await page.getByRole('button',{name:'Begin survey'}).click();
  await page.getByRole('button',{name:'Next'}).click();
  await page.getByRole('button',{name:'Next'}).click();
  await expect(page.locator('#Q01-1')).toBeFocused();
  for (let i=0;i<9;i++) {
    for (const choice of await page.getByRole('radio',{name:'Not applicable / unable to judge'}).all()) await choice.check();
    await page.getByRole('button',{name:'Next'}).click();
  }
  await page.getByText('Leadership commitment',{exact:true}).click();
  await page.getByRole('button',{name:'Edit leadership commitment'}).click();
  await page.locator('#Q01-5').check();
  await page.getByRole('button',{name:'Return to review'}).click();
  await page.getByRole('button',{name:'Submit assessment'}).click();
  await expect(page.getByText('Nothing has been added to published demo data.')).toBeVisible();
  expect(posts).toEqual([]);
  expect(await (await request.get('/api/dashboard')).json()).toEqual(before);
  expect((await request.get('/survey/invalid')).status()).toBe(404);
});

test('invitation preview and public API validation',async({page,request,context})=>{
  await context.grantPermissions(['clipboard-read','clipboard-write']);
  await page.goto('/invitations');
  await expect(page.getByRole('img',{name:'QR code for the public practice survey'})).toBeVisible();
  await expect(page.getByLabel('Practice survey link')).toHaveValue('http://localhost:3100/survey/demo-2026');
  await page.getByRole('button',{name:'Copy link'}).click();
  await expect(page.getByRole('status')).toHaveText('Link copied.');
  await expect(page.evaluate(()=>navigator.clipboard.readText())).resolves.toBe('http://localhost:3100/survey/demo-2026');
  await page.getByRole('button',{name:'Reminder',exact:true}).click();
  await expect(page.getByRole('heading',{name:/Reminder to take/})).toBeVisible();
  expect((await request.get('/api/dashboard?campaign=other')).status()).toBe(400);
  expect((await request.get('/api/dashboard?department=Operations&department=Engineering')).status()).toBe(400);
  expect((await request.post('/api/survey/invalid/submit',{data:{}})).status()).toBe(404);
  const endpoint = '/api/survey/demo-2026/submit';
  expect((await request.post(endpoint,{data:{email:'sample@example.test'}})).status()).toBe(400);
  const answers = Array.from({length:36},(_,i)=>({questionId:'Q'+String(i+1).padStart(2,'0'),rating:null}));
  const success = await request.post(endpoint,{data:{answers,questionSetVersion:'1.0',acknowledged:true,demographics:{},nonce:'48190400-2026-4000-8000-000000000001'}});
  expect(await success.json()).toEqual({status:'practice_only'});
});

test('dashboard and survey pass automated WCAG A and AA checks',async({page})=>{
  const {default:AxeBuilder} = await import('@axe-core/playwright');
  for (const route of ['/dashboard','/survey/demo-2026']) {
    await page.goto(route);
    await expect(page.getByRole('heading',{level:1})).toBeVisible();
    const report = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    expect(report.violations.map(({id,nodes})=>({id,targets:nodes.map(node=>node.target)}))).toEqual([]);
  }
});
