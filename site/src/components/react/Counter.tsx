import { CounterModel } from './counter-model'
import { useModel } from './use-model'

export default function Counter() {
  const model = useModel(() => new CounterModel())

  return (
    <div className="counter">
      <output className="counter__value" aria-live="polite">
        {model.count.value}
      </output>
      <p className="counter__doubled">
        ×2 = <strong>{model.doubled.value}</strong>
      </p>
      <button className="counter__btn" type="button" onClick={model.increment}>
        ＋1
      </button>
    </div>
  )
}
