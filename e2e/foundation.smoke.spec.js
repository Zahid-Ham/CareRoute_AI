import { expect, test } from '@playwright/test';

const TARGET_VIEWPORTS = [
  { name: 'mobile-360', width: 360, height: 800 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'tablet-1024', width: 1024, height: 768 },
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'desktop-1920', width: 1920, height: 1080 },
];

test.describe('Phase 01 Frame 01 — Public Landing & Foundation Smoke Tests', () => {
  test('renders landing page, MapLibre simulation preview, theme toggle, and zero JS errors', async ({
    page,
  }) => {
    const pageErrors = [];
    const consoleErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    await page.goto('/');
    await expect(page.getByRole('heading', { name: /Not the nearest hospital\./i })).toBeVisible();
    const simRegion = page.getByRole('region', { name: 'Emergency simulation preview' });
    await expect(simRegion.getByText('Simulation preview')).toBeVisible();
    await expect(simRegion.getByText('33 min')).toBeVisible();
    await expect(simRegion.getByText('20 min')).toBeVisible();
    await expect(simRegion.getByText('Recommended')).toBeVisible();
    const capRegion = page.getByRole('region', { name: 'Core capabilities' });
    await expect(capRegion.getByText('Clinical eligibility')).toBeVisible();
    await expect(capRegion.getByText('Arrival-time readiness')).toBeVisible();
    await expect(capRegion.getByText('Coordinated response')).toBeVisible();

    // Verify Frame 02 ProblemSection
    const problemHeading = page.getByRole('heading', { name: /Why emergency care/i });
    await problemHeading.scrollIntoViewIfNeeded();
    await expect(problemHeading).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Treatment delays', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Fragmented information', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Traffic and resource strain', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Treatment Delays', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Avoidable Transfers', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Resource Pressure', exact: true })).toBeVisible();
    const mumbaiImg = page.getByAltText(/Gateway of India on the Mumbai waterfront/i);
    await mumbaiImg.scrollIntoViewIfNeeded();
    await expect(mumbaiImg).toBeVisible();
    await expect
      .poll(() => mumbaiImg.evaluate((img) => img.complete && img.naturalWidth > 0))
      .toBe(true);

    // Verify Frame 03 SolutionSection + Platform anchor navigation
    const primaryNav = page.getByRole('navigation', { name: 'Primary navigation' });
    await primaryNav.getByRole('link', { name: 'Platform', exact: true }).click();
    const solutionHeading = page.getByRole('heading', {
      name: /A connected emergency care platform/i,
    });
    await expect(solutionHeading).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Dispatcher Command Centre' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Ambulance Interface' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Hospital Portal' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Faster decisions', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Better resource use' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Patient-centric care' })).toBeVisible();

    // Verify Frame 04 WorkflowSection + How it works anchor navigation
    await primaryNav.getByRole('link', { name: 'How it works', exact: true }).click();
    await expect(
      page.getByRole('heading', { name: /End-to-end emergency coordination/i })
    ).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Emergency Alert' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'CARE Analysis' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Intelligent Allocation' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Prepared Care' })).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Appropriate Hospital Matching' })
    ).toBeVisible();

    // Verify Frame 05 CARE Engine + Interactive Hospital Comparison
    await primaryNav.getByRole('link', { name: 'CARE Engine', exact: true }).click();
    await expect(
      page.getByRole('heading', { name: /AI-driven intelligence for/i })
    ).toBeVisible();
    const comparison = page.getByLabel('Interactive synthetic hospital recommendation comparison');
    await expect(comparison).toBeVisible();
    await comparison.getByRole('button', { name: 'Eligible', exact: true }).first().click();
    await comparison.getByRole('button', { name: 'Eligible', exact: true }).first().click();
    await expect(comparison.getByText('No eligible hospital available')).toBeVisible();
    await comparison.getByRole('button', { name: 'Reset' }).click();
    await expect(comparison.getByText('No eligible hospital available')).toBeHidden();

    // Verify Frame 06 Demo Section, Final CTA & Footer
    await expect(
      page.getByRole('heading', { name: /See CareRoute AI in action/i })
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: /Ready to experience smarter emergency care\?/i })
    ).toBeVisible();
    await expect(page.getByRole('contentinfo')).toContainText('Hackathon Prototype');

    // Verify MapLibre container mounted
    await expect(page.getByTestId('simulation-map')).toBeVisible();

    // Verify theme switching updates document dataset.theme
    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-theme', 'light');
    await page.getByRole('button', { name: /Switch to dark theme/i }).click();
    await expect(html).toHaveAttribute('data-theme', 'dark');

    // Verify CTA routes to Dispatcher Command Center
    await page.getByRole('link', { name: 'Launch Interactive Demo', exact: true }).click();
    await expect(
      page.getByRole('heading', { name: 'Dispatcher Command Center' })
    ).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('preserves /__dev/foundation with live backend connectivity', async ({ page }) => {
    await page.goto('/__dev/foundation');
    await expect(page.getByText('Backend: Connected')).toBeVisible({ timeout: 10000 });
  });

  for (const vp of TARGET_VIEWPORTS) {
    test(`landing page has no horizontal overflow at ${vp.name} (${vp.width}x${vp.height})`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/');
      await expect(page.getByRole('heading', { name: /Not the nearest hospital\./i })).toBeVisible();

      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth;
      });
      expect(overflow).toBe(false);
    });
  }
});
