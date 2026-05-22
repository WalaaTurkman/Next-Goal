import React from 'react';
import './Generic.css';
import Sportclub from '../sportclub/SportClub'
const Basketball = () => {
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
        <h1>كرة السلة</h1>
        <h2>الوصف</h2>
        <p>
          <div className='imgg'>
          كرة السلة هي رياضة جماعية تُلعب بين فريقين يتكون كل منهما من 5 لاعبين. 
          الهدف هو تسجيل النقاط عن طريق إدخال الكرة في سلة الفريق المنافس.
          <img src='/assets/images/HomePageimg/basectball.jpg'></img>
        </div>
        </p>
        
      </section>

      <section id="rules">
        <h2>القوانين</h2>
        <ul>
          <li>مدة المباراة 4 أشواط، كل شوط مدته 12 دقيقة.</li>
          <li>التسجيل يتم عبر رميات حرة (نقطة واحدة)، رميات داخل القوس (نقطتان)، ورميات من خارج القوس (ثلاث نقاط).</li>
          <li>يُمنع دفع اللاعبين الآخرين أو الإمساك بهم.</li>
          <li>يُعتبر اللاعب خارج اللعب إذا خرجت الكرة أو قدمه خارج حدود الملعب.</li>
          <li>الكرة يجب أن تُمرر أو تُسدد خلال 24 ثانية من حيازتها.</li>
        </ul>
      </section>

      <section id="famous-players">
        <h2>أشهر اللاعبين</h2>
        <ul>
          <li>مايكل جوردان - يعتبر من أعظم لاعبي كرة السلة في التاريخ، وحاز على 6 بطولات NBA.</li>
          <li>بيل راسل - أسطورة فريق بوسطن سيلتيكس بحصوله على 11 بطولة NBA.</li>
          <li>ماجيك جونسون - لاعب لوس أنجلوس ليكرز المميز بإبداعه في التمرير وصناعة اللعب.</li>
          <li>كريم عبد الجبار - اللاعب الأكثر تسجيلًا للنقاط في تاريخ الـNBA.</li>
        </ul>
      </section>

        <section id="clubs">
        <Sportclub />
      </section>
    </div>
  );
};

export default Basketball;