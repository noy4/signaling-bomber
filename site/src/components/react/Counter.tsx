import { CounterModel } from './counter-model'
import { useModel } from './use-model'

export default function Counter() {
  const model = useModel(() => new CounterModel())

  return (
    <div>
      <output>
        {model.count.value} × 2 = {model.doubled.value}
      </output>
      <button onClick={model.increment}>+1</button>
    </div>
  )
}
