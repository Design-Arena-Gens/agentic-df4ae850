const sections = [
  {
    heading: 'Video Title (Aakarshak)',
    content: '5 Minute Quick Chicken Karahi Recipe (Begginers Ke Liye Asaan)',
    tips: ['Curiosity (Shadiyon Wala Zaaiqa, Chef Ke Raaz) add kiya.']
  },
  {
    heading: 'Thumbnail Idea',
    content: 'Colorful, high-contrast plate of sizzling chicken karahi with steam and garnish.',
    tips: ['Color Contrast zaroor rakhein.', 'Text use karein jaise: \"5 Min Ready!\" ya \"Asli Karahi\".']
  },
  {
    heading: 'Description (Pehla Hissa)',
    content:
      'Assalam-o-Alaikum dosto! 🙏 Aaj main aapke liye laya/layi hoon woh Chicken Karahi recipe jise aap ne shaadiyon aur dhabon par khaya hoga! Yeh banane mein sirf 5 minute ki tayyari maangti hai aur iska zaaiqa lajawab hai. Agar aap kitchen mein naye hain, tab bhi yeh aapke liye hai! Poori video dekhiye taaki aap koi bhi Secret Tip miss na karein.',
    tips: ['Intro mein problem (easy recipe) aur solution (Shadiyon wala zaaiqa) dono bataye.']
  },
  {
    heading: 'Description (Ingredients)',
    content:
      'Zaroori Ajza (Ingredients):\n* Chicken: 1 kg\n* Tomatoes: 4 medium\n* Ginger Garlic Paste: 2 tbsp\n* Dahi/Yogurt: 1/2 cup (Optional)\n* Baaki masalon ke liye video dekhiye!',
    tips: ['Ingredients ki list deni']
  }
];

export default function Page() {
  return (
    <main className="page">
      <header className="hero">
        <p className="badge">Shadiyon Wala Zaaiqa</p>
        <h1>5 Minute Quick Chicken Karahi</h1>
        <p className="subtitle">Beginners ke liye asaan, dhaba style flavor with chef-level tips.</p>
      </header>
      <section className="grid">
        {sections.map((section) => (
          <article key={section.heading} className="card">
            <h2>{section.heading}</h2>
            <div className="content" dangerouslySetInnerHTML={{ __html: section.content.replace(/\n/g, '<br />') }} />
            {section.tips && section.tips.length > 0 && (
              <ul className="tips">
                {section.tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </section>
      <section className="cta">
        <h2>Thumbnail Text Ideas</h2>
        <div className="chips">
          {['5 Min Ready!', 'Asli Karahi', 'Chef Ke Raaz'].map((text) => (
            <span key={text} className="chip">
              {text}
            </span>
          ))}
        </div>
        <p>Ye phrases screen par bold aur contrasting colors mein rakhein for maximum clicks.</p>
      </section>
    </main>
  );
}
