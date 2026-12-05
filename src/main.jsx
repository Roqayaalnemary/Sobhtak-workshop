import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

function App() {
  const [scene, setScene] = useState(0)

  return (
    <main className="page">

      {/* المشهد الأول */}
      {scene === 0 && (
        <section className="scene">
          <div className="decor">✦</div>
          <p className="small-title">LOGIX INVITATION</p>
          <div className="gift">🎁</div>
          <h1>عندنا لكم تجربة مختلفة...</h1>
          <p>تجربة فيها إبداع ولمسة من ذوقكم</p>
          <button onClick={() => setScene(1)}>
            اكتشفوا المفاجأة ←
          </button>
        </section>
      )}

      {/* المشهد الثاني: تكوين السبحة */}
      {scene === 1 && (
        <section className="scene">
          <p className="small-title">A LITTLE CREATIVE MOMENT</p>

          <div className="bead-animation">
            <svg viewBox="0 0 300 220" className="bead-svg">
              <ellipse
                cx="150"
                cy="110"
                rx="95"
                ry="65"
                className="bead-string"
              />

              {Array.from({ length: 20 }, (_, i) => {
                const angle = (i * 2 * Math.PI) / 20 - Math.PI / 2
                const x = 150 + 95 * Math.cos(angle)
                const y = 110 + 65 * Math.sin(angle)

                const colors = [
                  '#697456',
                  '#c69b70',
                  '#e2cba8',
                  '#9b7653',
                  '#b6b99a'
                ]

                return (
                  <circle
                    key={i}
                    cx={x}
                    cy={y}
                    r="8"
                    fill={colors[i % colors.length]}
                    className="animated-bead"
                    style={{ animationDelay: `${i * 0.12}s` }}
                  />
                )
              })}
            </svg>
          </div>

          <h1>سبحتك على ذوقك</h1>
          <p>كل خرزة تختارونها تعكس لمستكم الخاصة</p>

          <button onClick={() => setScene(2)}>
            اكتشفوا التفاصيل ←
          </button>
        </section>
      )}

      {/* المشهد الثالث: الدعوة */}
      {scene === 2 && (
        <section className="scene">
          <p className="small-title">YOU ARE INVITED</p>
          <div className="icon">📿</div>

          <h1>يا أهل لوجيكس حيّاكم 🤍</h1>

          <p className="description">
            وش رايكم نخصص وقت للإبداع ونصنع شيء بأيدينا؟
            <br /><br />
            ندعوكم لورشة صناعة السبح.
            <br /><br />
            اختاروا ألوانكم ورتبوا خرزكم وصمموا سبحتكم
            بالطريقة اللي تعجبكم.
            <br /><br />
            كل شخص بيصنع سبحته بنفسه ويأخذها معه كتذكار.
          </p>

          <button onClick={() => setScene(3)}>
            تفاصيل الموعد ←
          </button>
        </section>
      )}

      {/* المشهد الرابع: الموعد */}
      {scene === 3 && (
        <section className="scene">
          <p className="small-title">SAVE THE DATE</p>
          <div className="icon">🗓️</div>

          <h1>موعدنا مع الإبداع</h1>

          <div className="date-card">
            <h2>ورشة صناعة السبح</h2>
            <h3>سبحتك على ذوقك</h3>
            <div className="divider"></div>
            <p>الأربعاء</p>
            <strong>11:00 صباحًا</strong>
          </div>

          <button onClick={() => setScene(4)}>
            متحمسين لكم ←
          </button>
        </section>
      )}

      {/* المشهد الخامس: تأكيد الحضور */}
      {scene === 4 && (
        <section className="scene">
          <div className="icon">🤍</div>

          <h1>تم! يسعدنا حضوركم</h1>

          <p>
            ننتظركم في ورشة
            <br />
            سبحتك على ذوقك
          </p>

          <p>جهّزوا ذوقكم وإبداعكم ✨</p>

          <div className="footer">
            بانتظاركم يوم الأربعاء · LOGIX
          </div>
        </section>
      )}

    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
