import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

function App() {
  const [scene, setScene] = useState(0)

  return (
    <main className="page">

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

      {scene === 1 && (
        <section className="scene">
          <p className="small-title">A LITTLE CREATIVE MOMENT</p>
          <div className="beads">🟤 🟢 🟠 🟡 🟤</div>
          <div className="bracelet">📿</div>
          <h1>سبحتك على ذوقك</h1>
          <p>كل خرزة تختارونها تعكس لمستكم الخاصة</p>
          <button onClick={() => setScene(2)}>
            اكتشفوا التفاصيل ←
          </button>
        </section>
      )}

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

      {scene === 4 && (
        <section className="scene">
          <div className="icon">🤍</div>
          <h1>كل خرزة تختارونها.. تحكي ذوقكم</h1>
          <p>بانتظار إبداعاتكم حياكم الله!</p>
          <button onClick={() => setScene(0)}>
            أكيد بحضر! ✨
          </button>
          <p className="footer">LOGIX · CREATE YOUR OWN STYLE</p>
        </section>
      )}

    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
