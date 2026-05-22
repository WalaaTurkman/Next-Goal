import React from 'react';
import './Generic.css'
import Sportclub from '../sportclub/SportClub'
const Handball = () => {
  return (
    <div className="basketball-container">
      <nav className="basketball-nav">
        <ul>
        <li><a href="#description">الوصف</a></li>
          <li><a href="#rules">القوانين</a></li>
          <li><a href="#famous-players">أشهر اللاعبين</a></li>
          <li><a href='#clubs'>أماكن الاندية</a></li>
        </ul>
      </nav>


      <section id="description">
        <h1>كرة اليد </h1>
        <h2>الوصف</h2>
        <p>
          <div className='imgg'>
          كرة اليد هي رياضة جماعية تُلعب بين فريقين، كل فريق يتكون من 7 لاعبين. 
          الهدف هو تسجيل النقاط عبر رمي الكرة في مرمى الفريق المنافس.
          <img src='/assets/images/HomePageimg/كرة اليد.jpg'></img>
        </div>
        </p>
        
      </section>

      <section id="rules">
        <h2>القوانين</h2>
        <ul>
        <li>تتكون المباراة من شوطين، كل شوط مدته 30 دقيقة.</li>
        <li>لا يُسمح للاعبين بلمس الكرة بأقدامهم.</li>
        <li>يُسمح للاعب بحمل الكرة لمدة 3 ثوانٍ فقط أو التحرك بها لثلاث خطوات.</li>
        <li>لا يُسمح بالدفع أو العرقلة أثناء اللعب.</li>
        <li>تُحتسب رمية جزاء إذا تم منع فرصة تسجيل هدف بطريقة غير قانونية.</li>
        </ul>
      </section>

      <section id="famous-players">
  <h2>أشهر اللاعبين</h2>
  <ul>
    <li>ميكيل هانسن - لاعب دنماركي، يُعتبر من أفضل لاعبي كرة اليد في العالم.</li>
    <li>دانييل نارسيس - لاعب فرنسي، فاز بالعديد من البطولات الأوروبية والعالمية.</li>
    <li>دوماغوي دوفنجاك - لاعب كرواتي، معروف بمهاراته الفائقة في الدفاع والهجوم.</li>
    <li>نيكولا كاراباتيتش (2) - لاعب فرنسي، أحد أبرز لاعبي كرة اليد في العالم، فاز بالعديد من البطولات العالمية.</li>
  </ul>
</section>

        <section id="clubs">
        <Sportclub />
      </section>
    </div>
  );
};
export default Handball;