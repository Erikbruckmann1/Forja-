/**
 * Formata um Money para exibição, omitindo centavos quando o valor é inteiro.
 * @param {import('../../domain/value-objects/Money.js').Money} money
 */
export const formatMoney = (money, locale = 'pt-BR') => {
  const hasCents = money.cents % 100 !== 0;
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: money.currency,
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: hasCents ? 2 : 0,
  }).format(money.cents / 100);
};
