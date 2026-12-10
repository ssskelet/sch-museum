import plan from '../data/plan.json'

function plural(count, one, few, many) {
  const mod10 = count % 10
  const mod100 = count % 100
  if (mod10 === 1 && mod100 !== 11) return one
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few
  return many
}

function formatDate(value) {
  if (!value) return ''
  const date = new Date(`${value}T00:00:00`)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })
}

export function Plan() {
  const rowsTotal = plan.sections.reduce((sum, section) => sum + section.rows.length, 0)

  return (
    <section className="section section--plan" id="plan" aria-labelledby="plan-title">
      <div className="container">
        <div className="plan" data-reveal>
          <header className="plan__head">
            <p className="eyebrow">
              <span className="eyebrow__line" aria-hidden="true" />
              Документы
            </p>
            <h2 id="plan-title">План работы музея</h2>
            {plan.year && <p className="plan__year">{plan.year}</p>}
            <p className="plan__lead">
              План работы исторического (общеисторического) музея «Память поколений»:
              {' '}
              {plan.sections.length}
              {' '}
              {plural(plan.sections.length, 'раздел', 'раздела', 'разделов')},
              {' '}
              {rowsTotal}
              {' '}
              {plural(rowsTotal, 'мероприятие', 'мероприятия', 'мероприятий')}.
            </p>
          </header>

          {(plan.goal || plan.tasks.length > 0) && (
            <div className="plan__summary">
              {plan.goal && (
                <div className="plan__goal">
                  <h3>Цель</h3>
                  <p>{plan.goal}</p>
                </div>
              )}
              {plan.tasks.length > 0 && (
                <div className="plan__tasks">
                  <h3>Задачи</h3>
                  <ul>
                    {plan.tasks.map((task) => (
                      <li key={task.slice(0, 32)}>{task}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          <div className="plan__groups">
            {plan.sections.map((section, index) => (
              <details className="plan-group" key={section.title} open={index === 0}>
                <summary className="plan-group__summary">
                  <span className="plan-group__title">{section.title}</span>
                  <span className="plan-group__count">
                    {section.rows.length}
                    {' '}
                    {plural(section.rows.length, 'мероприятие', 'мероприятия', 'мероприятий')}
                  </span>
                </summary>

                <div className="plan-group__body">
                  <table className="plan-table">
                    <caption className="visually-hidden">{section.title}</caption>
                    <thead>
                      <tr>
                        <th scope="col">Дата</th>
                        <th scope="col">Мероприятие</th>
                        <th scope="col">Место</th>
                        <th scope="col">Ответственный</th>
                      </tr>
                    </thead>
                    <tbody>
                      {section.rows.map((row, rowIndex) => (
                        <tr key={`${section.title}-${rowIndex}`}>
                          <td data-label="Дата">{row.date}</td>
                          <td data-label="Мероприятие">{row.event}</td>
                          <td data-label="Место">{row.place}</td>
                          <td data-label="Ответственный">{row.responsible}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </details>
            ))}
          </div>

          <p className="plan__source">
            Источник:{' '}
            <a href={plan.source} target="_blank" rel="noopener noreferrer">
              официальный сайт школы
            </a>
            {plan.updatedAt && (
              <>
                {' '}
                · обновлено {formatDate(plan.updatedAt)}
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  )
}
