
import { test, expect } from '@playwright/test';

test('Test To-Do App @sanity', async ({ page }) => {

  // 1. Open the To-Do application
  await page.goto('https://todomvc.com/examples/react/dist/');

  const todoInput = page.getByTestId('text-input');

  // 2. Verify that the input field is visible
  await expect(todoInput).toBeVisible();

  // 3. Add four To-Do tasks
  await todoInput.fill('buy grocery');
  await todoInput.press('Enter');

  await todoInput.fill('go for a walk');
  await todoInput.press('Enter');

  await todoInput.fill('rest');
  await todoInput.press('Enter');

  await todoInput.fill('play');
  await todoInput.press('Enter');

  // 4. Verify that all four tasks are added
  await expect(page.getByRole('listitem').filter({
    hasText: 'buy grocery'
  })).toBeVisible();

  await expect(page.getByRole('listitem').filter({
    hasText: 'go for a walk'
  })).toBeVisible();

  await expect(page.getByRole('listitem').filter({
    hasText: 'rest'
  })).toBeVisible();

  await expect(page.getByRole('listitem').filter({
    hasText: 'play'
  })).toBeVisible();

  // 5. Mark two tasks as completed
  const restTask = page.getByRole('listitem').filter({
    hasText: 'rest'
  });

  const groceryTask = page.getByRole('listitem').filter({
    hasText: 'buy grocery'
  });

  await restTask.getByTestId('todo-item-toggle').check();
  await groceryTask.getByTestId('todo-item-toggle').check();

  // 6. Verify completed tasks
  await expect(restTask).toHaveClass(/completed/);
  await expect(groceryTask).toHaveClass(/completed/);

  // 7. Test Completed filter
  await page.getByRole('link', { name: 'Completed' }).click();

  await expect(restTask).toBeVisible();
  await expect(groceryTask).toBeVisible();

  // 8. Test Active filter
  await page.getByRole('link', { name: 'Active' }).click();

  await expect(page.getByRole('listitem').filter({
    hasText: 'go for a walk'
  })).toBeVisible();

  await expect(page.getByRole('listitem').filter({
    hasText: 'play'
  })).toBeVisible();

  // 9. Test All filter
  await page.getByRole('link', { name: 'All' }).click();

  await expect(page.getByTestId('footer')).toBeVisible();

  await expect(page.getByTestId('footer-navigation'))
    .toContainText('Active');

  // 10. Verify Clear completed button
  const clearButton = page.getByRole('button', {
    name: 'Clear completed',
    exact: true
  });

  await expect(clearButton).toBeVisible();

  // 11. Clear completed tasks
  await clearButton.click();

  // 12. Verify completed tasks are removed
  await expect(restTask).toHaveCount(0);
  await expect(groceryTask).toHaveCount(0);

  // 13. Verify active tasks still exist
  await expect(page.getByRole('listitem').filter({
    hasText: 'go for a walk'
  })).toBeVisible();

  await expect(page.getByRole('listitem').filter({
    hasText: 'play'
  })).toBeVisible();

 // await expect(page.locator('.todo-list li')).toHaveCount(2)

  //await expect(page.locator('.todo-list li')).toHaveCount(3)
});


 
