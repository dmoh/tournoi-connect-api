import {
  createTournamentSchema,
  nextEditionSchema,
  ONE_CATEGORY_PER_TOURNAMENT,
} from './organizer.schemas.js';

const draft = {
  name: 'Coupe de Noël U11',
  sport: 'football',
  date: '2026-12-12',
  startTime: '09:00',
  endTime: '16:00',
  venueName: 'Stade de Bonneville',
  city: 'Bonneville',
  lat: 46.08,
  lng: 6.4,
  fields: 2,
  outdoor: true,
  categories: ['U11'],
  maxTeams: 12,
  feeEuros: 80,
  registrationDeadline: '2026-12-05',
  format: 'groups-knockout',
  matchMinutes: 10,
  breakMinutes: 5,
};

describe('createTournamentSchema : une catégorie par tournoi', () => {
  it('accepte une seule catégorie', () => {
    const parsed = createTournamentSchema.safeParse(draft);
    expect(parsed.success).toBe(true);
    expect(parsed.data?.categories).toEqual(['U11']);
  });

  it('refuse deux catégories, avec le message à montrer', () => {
    const parsed = createTournamentSchema.safeParse({
      ...draft,
      categories: ['U11', 'U11 F'],
    });
    expect(parsed.success).toBe(false);
    expect(parsed.error?.issues).toEqual([
      expect.objectContaining({
        path: ['categories'],
        message: ONE_CATEGORY_PER_TOURNAMENT,
      }),
    ]);
    expect(ONE_CATEGORY_PER_TOURNAMENT).toBe(
      'Une catégorie par tournoi : créez un tournoi par catégorie.',
    );
  });

  it('refuse un tournoi sans catégorie', () => {
    const parsed = createTournamentSchema.safeParse({
      ...draft,
      categories: [],
    });
    expect(parsed.success).toBe(false);
    expect(parsed.error?.issues[0]?.path).toEqual(['categories']);
  });

  it('lit toujours un brouillon d’édition suivante à plusieurs catégories', () => {
    const parsed = nextEditionSchema.shape.draft.safeParse({
      ...draft,
      categories: ['U11', 'U11 F'],
    });
    expect(parsed.success).toBe(true);
    expect(parsed.data?.categories).toEqual(['U11', 'U11 F']);
  });
});
