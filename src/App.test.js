import '@testing-library/jest-dom';
import { act, fireEvent, render, screen } from '@testing-library/react';
import App from './App';

jest.mock('react-confetti', () => () => <div data-testid="confetti" />);

describe('Magic Memory App', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    window.localStorage.clear();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('Classic mode briefly peeks all cards before starting play', () => {
    render(<App />);

    expect(screen.getByText('Memorize the board...')).toBeInTheDocument();
    const cardsDuringPeek = screen.getAllByRole('button', { pressed: true });
    expect(cardsDuringPeek).toHaveLength(12);

    act(() => {
      jest.advanceTimersByTime(1500);
    });

    expect(
      screen.getByText('Relaxed matching with a brief starting peek')
    ).toBeInTheDocument();
    const faceDownCards = screen.getAllByRole('button', {
      name: 'Face-down card',
    });
    expect(faceDownCards).toHaveLength(12);
  });

  test('switching themes updates body dataset and title mid-game', () => {
    render(<App />);

    act(() => {
      jest.advanceTimersByTime(1500);
    });

    fireEvent.change(screen.getByLabelText('Theme'), {
      target: { value: 'autumn' },
    });

    expect(document.body.dataset.theme).toBe('autumn');
    expect(document.title).toBe('Autumn Match');
    expect(screen.getByRole('heading', { name: 'Autumn Match' })).toBeInTheDocument();
  });

  test('Daily Challenge locks difficulty to 4x4 Daily', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText('Mode'), {
      target: { value: 'daily' },
    });

    const difficultySelect = screen.getByLabelText('Difficulty');
    expect(difficultySelect).toBeDisabled();
    expect(screen.getByRole('option', { name: '4×4 Daily' })).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: 'Face-down card' })).toHaveLength(16);
  });

  test('mute button toggles aria-pressed and persists to localStorage', () => {
    render(<App />);

    const muteBtn = screen.getByRole('button', { name: 'Mute sound effects' });
    expect(muteBtn).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(muteBtn);

    const unmuteBtn = screen.getByRole('button', {
      name: 'Unmute sound effects',
    });
    expect(unmuteBtn).toHaveAttribute('aria-pressed', 'true');
    expect(JSON.parse(window.localStorage.getItem('magic-memory-settings-v1')).muted).toBe(
      true
    );
  });

  test('keyboard arrow navigation moves focus across cards', () => {
    render(<App />);

    act(() => {
      jest.advanceTimersByTime(1500);
    });

    const cards = screen.getAllByRole('button', { name: 'Face-down card' });
    cards[0].focus();
    expect(cards[0]).toHaveFocus();

    fireEvent.keyDown(cards[0], { key: 'ArrowRight' });
    expect(cards[1]).toHaveFocus();

    fireEvent.keyDown(cards[1], { key: 'ArrowDown' });
    expect(cards[5]).toHaveFocus();
  });

  test('Blitz countdown expiry reveals unmatched cards and opens modal', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText('Mode'), {
      target: { value: 'countdown' },
    });

    const cards = screen.getAllByRole('button', { name: 'Face-down card' });
    fireEvent.click(cards[0]);

    act(() => {
      jest.advanceTimersByTime(45000);
    });

    expect(screen.getByText("Time's Up!")).toBeInTheDocument();
    const revealedCards = screen.getAllByRole('button', {
      name: /\(unmatched\)$/,
    });
    expect(revealedCards.length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole('button', { name: 'View Board' }));
    expect(screen.getByRole('button', { name: 'View Results' })).toBeInTheDocument();
  });
});
