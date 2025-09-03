import { getDimension } from '../functional';
import { test } from '@jest/globals';
import { expect } from '@jest/globals';

test('revision getDim', () => {
  const pers = Object.defineProperty(
    {
      name: 'Лучник',
      type: 'Bowman',
      health: 50,
      level: 3,
      attack: 40,
      defence: 10,
      special: [
        {
          id: 8,
          name: 'Двойной выстрел',
          icon: 'http://...',
          description: 'Двойной выстрел наносит двойной урон'
        },
        {
          id: 9,
          name: 'Нокаутирующий удар',
          icon: 'http://...'
          // <- обратите внимание, описание "засекречено"
        }
      ]
    },
    'special',
    { enumerable: false }
  );

  expect(getDimension(pers)).toEqual([
    {
      id: 8,
      name: 'Двойной выстрел',
      icon: 'http://...',
      description: 'Двойной выстрел наносит двойной урон'
    },
    {
      id: 9,
      name: 'Нокаутирующий удар',
      icon: 'http://...',
      description: 'Описание не доступно'
    }
  ]);

  const pers1 = {
    name: 'Лучник',
    type: 'Bowman',
    health: 50,
    level: 3,
    attack: 40,
    defence: 10
  };

  expect(getDimension(pers1)).toStrictEqual('Персонаж не имеет спецатак');
});
