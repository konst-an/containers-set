import Team from '../src/Team';
import Character from '../src/Character';

test('add character', () => {
    const team = new Team();
    const char = new Character('Character');

    team.add(char);

    expect(team.toArray()).toEqual([char]);
    });

test('Персонаж уже существует', () => {
    const team = new Team();
    const char = new Character('Character');

    team.add(char);

    expect(() => team.add(char)).toThrow('Персонаж уже существует');
});

test('addAll добавляет несколько символов', () => {
    const team = new Team();
    const char1 = new Character('Character1');
    const char2 = new Character('Character2');

    team.addAll(char1, char2);

    expect(team.toArray()).toEqual([char1, char2]);
});

test('addAll не выдает дубликаты', () => {
    const team = new Team();
    const char = new Character('Character');

    team.addAll(char, char);

    expect(team.toArray()).toEqual([char]);
});