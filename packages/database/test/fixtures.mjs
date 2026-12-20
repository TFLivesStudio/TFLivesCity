// These fixtures are imported exclusively from test files, never published in dist.
import { accounts, departments, memberships, organizations } from '../dist/index.js';

export async function seedSynthetic(db) {
  const [alice, bob] = await db
    .insert(accounts)
    .values([
      { usernameNormalized: 'fixture_alice', displayName: 'Fixture Alice' },
      { usernameNormalized: 'fixture_bob', displayName: 'Fixture Bob' },
    ])
    .returning();
  const [orgA, orgB] = await db
    .insert(organizations)
    .values([{ name: 'Fixture Organization A' }, { name: 'Fixture Organization B' }])
    .returning();
  await db.insert(memberships).values([
    { accountId: alice.id, organizationId: orgA.id },
    { accountId: bob.id, organizationId: orgB.id },
  ]);
  const [deptA, deptA2, deptB] = await db
    .insert(departments)
    .values([
      { organizationId: orgA.id, name: 'Fixture Department A1' },
      { organizationId: orgA.id, name: 'Fixture Department A2' },
      { organizationId: orgB.id, name: 'Fixture Department B' },
    ])
    .returning();
  return { alice, bob, orgA, orgB, deptA, deptA2, deptB };
}

export function hasSqlState(expected) {
  return (error) => (error?.cause?.code ?? error?.code) === expected;
}
