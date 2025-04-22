export default function formatNumberWithSpace(value: number | string) {
    return Number(value)
      .toFixed(0) // butun son sifatida
      .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }