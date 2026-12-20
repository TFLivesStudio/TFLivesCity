import { parseId, parseTfcAmount } from '../src/index.js';
import type { AccountId, OrganizationId, TfcAmount } from '../src/index.js';

const account: AccountId = parseId('a1', 'account', 'account');
const organization: OrganizationId = parseId('o1', 'organization', 'organization');
const amount: TfcAmount = parseTfcAmount('9007199254740993');
// @ts-expect-error An organization identifier is not an account identifier.
const wrongAccount: AccountId = organization;
// @ts-expect-error Wire amounts may not be numbers.
const wrongAmount: TfcAmount = 1;
// @ts-expect-error Arbitrary strings must pass amount parsing first.
const unvalidatedAmount: TfcAmount = '123';
void [account, amount, wrongAccount, wrongAmount, unvalidatedAmount];
