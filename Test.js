class TestData {
    constructor() {
        this.testCases = [
            { key: 'name', value: 'Alice', description: 'Строковый ключ' },
            { key: 'age', value: 25, description: 'Числовое значение' },
            { key: 'isStudent', value: true, description: 'Булево значение' },
            { key: 'scores', value: [90, 85, 95], description: 'Массив как значение' },
            { key: 'address', value: { city: 'Berlin', zip: '10115' }, description: 'Объект как значение' },
            { key: '', value: 'empty key', description: 'Пустая строка как ключ' },
            { key: 'email', value: 'alice@example.com', description: 'Email как значение' },
            { key: 'phone', value: '+1234567890', description: 'Телефонный номер' },
            { key: 'birthDate', value: new Date('1998-05-15'), description: 'Дата как значение' },
            { key: 'salary', value: 50000.50, description: 'Дробное число' },
            { key: 'tags', value: ['javascript', 'programming', 'hashmap'], description: 'Массив строк' },
            { key: 'metadata', value: { created: '2024-01-01', version: '1.0.0' }, description: 'Вложенный объект' },
            { key: 'nullValue', value: null, description: 'Null значение' },
            { key: 'undefinedValue', value: undefined, description: 'Undefined значение' },
            { key: 'longKeyNameForTestingHashCollisions', value: 'Long key test', description: 'Длинный ключ' },
            { key: 'a', value: 'Single character key', description: 'Однобуквенный ключ' },
            { key: 'username', value: 'alice123', description: 'Имя пользователя' },
            { key: 'password', value: 'securePassword123!', description: 'Пароль' },
            { key: 'avatar', value: 'https://example.com/avatar.jpg', description: 'URL как значение' },
            { key: 'permissions', value: ['read', 'write', 'execute'], description: 'Массив прав доступа' },
            { key: 'settings', value: { theme: 'dark', language: 'en', notifications: true }, description: 'Настройки' },
            { key: 'history', value: [{ date: '2024-01-01', action: 'login' }], description: 'Массив объектов' },
            { key: 'counter', value: 0, description: 'Нулевое значение' },
            { key: 'maxValue', value: Number.MAX_SAFE_INTEGER, description: 'Максимальное число' },
            { key: 'minValue', value: Number.MIN_SAFE_INTEGER, description: 'Минимальное число' },
            { key: 'special chars !@#$%', value: 'Special key test', description: 'Ключ со спецсимволами' },
            { key: 'unicodeКлюч', value: 'Unicode test', description: 'Ключ с Unicode' },
            { key: 'veryLongKeyValuePairForTestingHashFunctionPerformanceWithLongStringsAndLargeDataSets', 
                value: 'Very long value for testing hash function performance with large data sets and long strings', 
                description: 'Очень длинный ключ и значение' },
            { key: 'nestedObject', value: { 
                level1: { 
                    level2: { 
                        level3: { 
                            final: 'deep value' 
                        } 
                    } 
                } 
            }, description: 'Глубоко вложенный объект' },
            { key: 'functionValue', value: function() { return 'I am a function'; }, description: 'Функция как значение' },
            { key: 'regex', value: /^[a-zA-Z]+$/, description: 'Регулярное выражение' },
            { key: 'buffer', value: Buffer.from('hello'), description: 'Буфер данных' },
            { key: 'symbolKey', value: 'Symbol value', description: 'Ключ символа' },
            { key: 'booleanFalse', value: false, description: 'Ложное булево значение' },
            { key: 'largeArray', value: Array(1000).fill('test'), description: 'Большой массив' },
            { key: 'complexObject', value: { 
                array: [1, 2, 3], 
                object: { nested: true }, 
                string: 'test',
                number: 42,
                boolean: false,
                null: null
            }, description: 'Комплексный объект' },
            { key: 'emoji😊', value: 'Emoji key test', description: 'Ключ с эмодзи' },
            { key: 'whitespace key', value: 'Key with spaces', description: 'Ключ с пробелами' },
            { key: 'TAB\tKEY', value: 'Key with tab', description: 'Ключ с табуляцией' },
            { key: 'newline\nkey', value: 'Key with newline', description: 'Ключ с переносом строки' },
            { key: 'repeat', value: 'Repeated value 1', description: 'Первый повторный ключ' },
            { key: 'repeat', value: 'Repeated value 2', description: 'Второй повторный ключ' },
            { key: 'UPPERCASE', value: 'Uppercase key test', description: 'Ключ в верхнем регистре' },
            { key: 'lowercase', value: 'Lowercase key test', description: 'Ключ в нижнем регистре' },
            { key: 'MixedCaseKey', value: 'Mixed case key test', description: 'Ключ со смешанным регистром' },
            { key: 'number123', value: 'Key starting with number', description: 'Ключ, начинающийся с цифры' },
            { key: '_underscore', value: 'Underscore key', description: 'Ключ с подчеркиванием' },
            { key: 'hyphen-key', value: 'Hyphen key', description: 'Ключ с дефисом' },
            { key: 'dot.key', value: 'Dot key', description: 'Ключ с точкой' },
            { key: 'multiple.dots.key', value: 'Multiple dots key', description: 'Ключ с несколькими точками' }
        ];
    }
    getTestCases() {
        return this.testCases;
    }
    getRandomTestCase() {
        const randomIndex = Math.floor(Math.random() * this.testCases.length);
        return this.testCases[randomIndex];
    }
}

//console.log(data.testCases[0].key);
module.exports = TestData;