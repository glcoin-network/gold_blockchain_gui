import { calculateBaseFarmerReward, calculatePoolReward } from './blockRewards';

const MOJO_PER_GOLD = 1_000_000_000_000;
const BLOCKS_PER_YEAR = 1_681_920;

describe('GOLD block rewards', () => {
  test.each([
    [1, 0.125],
    [3 * BLOCKS_PER_YEAR, 0.0625],
    [6 * BLOCKS_PER_YEAR, 0.03125],
    [9 * BLOCKS_PER_YEAR, 0.015625],
  ])('calculates the base farmer reward at height %i', (height, reward) => {
    expect(calculateBaseFarmerReward(height).toNumber()).toBe(reward * MOJO_PER_GOLD);
  });

  test.each([
    [1, 0.875],
    [3 * BLOCKS_PER_YEAR, 0.4375],
    [6 * BLOCKS_PER_YEAR, 0.21875],
    [9 * BLOCKS_PER_YEAR, 0.109375],
  ])('calculates the pool reward at height %i', (height, reward) => {
    expect(calculatePoolReward(height).toNumber()).toBe(reward * MOJO_PER_GOLD);
  });
});
