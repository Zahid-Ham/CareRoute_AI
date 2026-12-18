import { describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../src/app/App.jsx';
import * as healthService from '../src/services/health.js';

describe('Landing page and foundation route', () => {
  it('renders public landing page at / with hero, synthetic simulation preview, and capabilities', async () => {
    window.history.pushState({}, '', '/');
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /Not the nearest hospital\./i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /The earliest appropriate care\./i })
    ).toBeInTheDocument();
    expect(screen.getByText(/Hackathon prototype · Simulated emergency data/i)).toBeInTheDocument();

    expect(await screen.findByRole('heading', { name: 'Hospital A' })).toBeInTheDocument();
    expect(screen.getAllByText('33 min').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole('heading', { name: 'Hospital B' })).toBeInTheDocument();
    expect(screen.getAllByText('20 min').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Recommended').length).toBeGreaterThanOrEqual(1);

    expect(screen.getByText('Clinical eligibility')).toBeInTheDocument();
    expect(screen.getByText('Arrival-time readiness')).toBeInTheDocument();
    expect(screen.getAllByText('Coordinated response').length).toBeGreaterThanOrEqual(2);

    // Frame 02: Problem Statement & Mumbai Emergency Challenges
    expect(screen.getByRole('heading', { name: /Why emergency care/i })).toBeInTheDocument();
    expect(screen.getByText('Treatment delays')).toBeInTheDocument();
    expect(screen.getByText('Fragmented information')).toBeInTheDocument();
    expect(screen.getByText('Traffic and resource strain')).toBeInTheDocument();
    expect(screen.getByText('Treatment Delays')).toBeInTheDocument();
    expect(screen.getByText('Avoidable Transfers')).toBeInTheDocument();
    expect(screen.getByText('Resource Pressure')).toBeInTheDocument();
    expect(screen.getByAltText(/Gateway of India on the Mumbai waterfront/i)).toBeInTheDocument();

    // Frame 03: Proposed Solution & Platform Capabilities
    expect(
      screen.getByRole('heading', { name: /A connected emergency care platform/i })
    ).toBeInTheDocument();
    expect(screen.getByLabelText('CareRoute AI connected ecosystem diagram')).toBeInTheDocument();
    expect(screen.getByText('Dispatcher Command Centre')).toBeInTheDocument();
    expect(screen.getByText('Ambulance Interface')).toBeInTheDocument();
    expect(screen.getByText('Hospital Portal')).toBeInTheDocument();
    expect(screen.getByText('Faster decisions')).toBeInTheDocument();
    expect(screen.getByText('Better resource use')).toBeInTheDocument();
    expect(screen.getByText('Patient-centric care')).toBeInTheDocument();

    // Frame 04: How It Works — Emergency Coordination Workflow
    expect(
      screen.getByRole('heading', { name: /End-to-end emergency coordination/i })
    ).toBeInTheDocument();
    expect(screen.getByText('Emergency Alert')).toBeInTheDocument();
    expect(screen.getByText('CARE Analysis')).toBeInTheDocument();
    expect(screen.getByText('Intelligent Allocation')).toBeInTheDocument();
    expect(screen.getByText('Prepared Care')).toBeInTheDocument();
    expect(screen.getByText('Appropriate Hospital Matching')).toBeInTheDocument();
    expect(screen.getByText('Optimized Routing')).toBeInTheDocument();
    expect(screen.getByText('Real-Time Coordination')).toBeInTheDocument();

    // Frame 05: CARE Intelligence Engine
    expect(
      screen.getByRole('heading', { name: /AI-driven intelligence for/i })
    ).toBeInTheDocument();
    expect(screen.getByLabelText('CARE Engine architecture diagram')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /C — Clinical Eligibility/i })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /A — Arrival-Time Readiness/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /R — Route & Resource Optimization/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /E — Emergency Execution/i })).toBeInTheDocument();

    // Frame 06: Interactive Demo, Final CTA & Footer
    expect(
      screen.getByRole('heading', { name: /See CareRoute AI in action/i })
    ).toBeInTheDocument();
    expect(screen.getByText('End-to-End Case Flow')).toBeInTheDocument();
    expect(screen.getByText('Change Scenario Inputs')).toBeInTheDocument();
    expect(screen.getByText('Explainable Hospital Recommendations')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Ready to experience smarter emergency care\?/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toHaveTextContent('Hackathon Prototype');
  });

  it('recalculates CARE recommendation and enforces clinical eligibility constraints', async () => {
    const user = userEvent.setup();
    window.history.pushState({}, '', '/');
    render(<App />);

    const waitInputA = screen.getByLabelText('Hospital A remaining wait minutes');
    await user.clear(waitInputA);
    await user.type(waitInputA, '2');
    expect(screen.getAllByText('10 min').length).toBeGreaterThanOrEqual(1);

    // Toggle both hospitals ineligible -> escalation notice
    const eligibleButtons = screen.getAllByRole('button', { name: /Eligible/i });
    await user.click(eligibleButtons[0]);
    await user.click(eligibleButtons[1]);
    expect(screen.getByText('No eligible hospital available')).toBeInTheDocument();

    // Reset restores defaults
    await user.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.queryByText('No eligible hospital available')).not.toBeInTheDocument();
  });

  it('toggles mobile navigation menu cleanly', async () => {
    const user = userEvent.setup();
    window.history.pushState({}, '', '/');
    render(<App />);

    const menuButton = screen.getByRole('button', { name: 'Open navigation menu' });
    await user.click(menuButton);
    expect(screen.getByRole('navigation', { name: 'Mobile navigation' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Close navigation menu' }));
    await waitFor(() => {
      expect(
        screen.queryByRole('navigation', { name: 'Mobile navigation' })
      ).not.toBeInTheDocument();
    });
  });

  it('preserves development-only foundation verification page at /__dev/foundation', async () => {
    vi.spyOn(healthService, 'fetchBackendHealth').mockResolvedValue({
      app_name: 'CareRoute AI',
      version: '0.1.0',
      status: 'ok',
      environment: 'test',
      timestamp: '2026-12-14T12:00:00Z',
    });

    window.history.pushState({}, '', '/__dev/foundation');
    render(<App />);

    expect(screen.getByText(/Temporary Foundation Verification Page/i)).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByText('Backend: Connected')).toBeInTheDocument();
    });
  });
});
