import { useStore } from '../context/useStore'

const labels = { uz: 'Gullar yuklanmoqda…', ru: 'Загружаем цветы…', en: 'Loading flowers…', fr: 'Chargement des fleurs…' }

export default function ProductLoading() {
  const language = useStore(state => state.language)
  return <p className="product-loading" role="status"><span aria-hidden="true" />{labels[language]}</p>
}
