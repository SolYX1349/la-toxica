export class SearchEngine {
    constructor(keywordsMap = null, synonymsMap = null) {
        this.genericKeywords = keywordsMap || {
            chelas: ['chela', 'chelas', 'cerveza', 'cervezas', 'michelada', 'micheladas', 'helada', 'heladas', 'refresco', 'agua', 'coronas', 'victorias'],
            tequila: ['tequila', 'tequilas', 'cantarito', 'paloma', 'charro negro'],
            vodka: ['vodka', 'vodkas', 'azulito', 'rojito', 'smirnoff', 'absolut'],
            mojitos: ['mojito', 'mojitos'],
            cocteleria: ['coctel', 'cocteles', 'cocteleria', 'trago', 'tragos', 'cocteles preparados'],
            'sin-alcohol': ['sin alcohol', 'limonada', 'mocktail'],
            snacks: ['comida', 'comidas', 'snack', 'snacks', 'alita', 'alitas', 'botana', 'botanas', 'hamburguesa', 'hotdog', 'papas', 'nachos'],
            bottles: ['botella', 'botellas', 'copeo', 'copa', 'copas', 'licor', 'licores', 'servicio de botellas'],
            whisky: ['whisky', 'whiskey', 'buchanans', 'chivas', 'jack daniels'],
            brandi: ['brandi', 'brandy', 'torres'],
            ron: ['ron', 'rones', 'bacardi', 'capitan morgan'],
            mezcal: ['mezcal', '400 conejos'],
            vino: ['vino', 'vinos'],
            ginebra: ['ginebra', 'gin', 'bombay'],
            cognac: ['cognac', 'coñac', 'martell']
        };

        this.synonyms = synonymsMap || {
            '70': ['70', 'setenta'],
            'setenta': ['70', 'setenta'],
            '1800': ['1800', 'mil ochocientos'],
            'bbq': ['bbq', 'barbacoa'],
            'chela': ['chela', 'cerveza'],
            'chelas': ['chela', 'chelas', 'cerveza', 'cervezas'],
            'cerveza': ['chela', 'cerveza'],
            'cervezas': ['chelas', 'cervezas'],
            'michelada': ['michelada'],
            'micheladas': ['michelada', 'micheladas'],
            'alita': ['alita', 'alitas'],
            'alitas': ['alita', 'alitas'],
            'comida': ['comida', 'snack', 'alitas', 'hamburguesa', 'hotdog', 'papas', 'nachos'],
            'snack': ['comida', 'snack'],
            'snacks': ['comida', 'snacks'],
            'botella': ['botella', 'botellas', 'copeo', 'copa'],
            'botellas': ['botella', 'botellas', 'copeo', 'copas'],
            '10': ['10', 'diez'],
            '15': ['15', 'quince']
        };
    }

    normText(str) {
        if (!str) return '';
        return str
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-z0-9\s]/g, " ")
            .trim();
    }

    isGenericMatch(qNorm, categoryId, categoryName) {
        if (!qNorm) return false;
        const catNameNorm = this.normText(categoryName);
        const catIdNorm = this.normText(categoryId);

        if (catNameNorm.includes(qNorm) || catIdNorm.includes(qNorm) || qNorm.includes(catIdNorm)) {
            return true;
        }

        const keywords = this.genericKeywords[categoryId] || [];
        return keywords.some(kw => qNorm === kw || qNorm.includes(kw));
    }

    matchSpecificItem(qNorm, fieldsText) {
        if (!qNorm) return true;
        const targetNorm = this.normText(fieldsText);
        const tokens = qNorm.split(/\s+/).filter(Boolean);

        return tokens.every(token => {
            if (targetNorm.includes(token)) return true;
            const syns = this.synonyms[token];
            if (syns && syns.some(s => targetNorm.includes(s))) return true;
            return false;
        });
    }
}
