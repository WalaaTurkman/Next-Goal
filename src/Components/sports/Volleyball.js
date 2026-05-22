import React from 'react';
import './Generic.css'
import Sportclub from '../sportclub/SportClub'
const Volleyball = () => {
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
        <h1>كرة الطائرة</h1>
        <h2>الوصف</h2>
        <p>
          <div className='imgg'>
          كرة الطائرة هي رياضة تُلعب بين فريقين، كل فريق يتكون من 6 لاعبين. 
          الهدف هو تسجيل النقاط عن طريق إرسال الكرة فوق الشبكة ولمس أرض الفريق المنافس.
          <img src='/assets/images/HomePageimg/تنس الطاولة.jpg'></img>
        </div>
        </p>
        
      </section>

      <section id="rules">
        <h2>القوانين</h2>
        <ul>
        <li>تُحسم المباراة على أفضل 3 أو 5 أشواط، كل شوط يصل إلى 25 نقطة.</li>
        <li>لا يُسمح للفريق بلمس الكرة أكثر من 3 مرات قبل إرسالها للفريق الآخر.</li>
        <li>إذا لمست الكرة الشبكة أثناء الإرسال ولم تعبر، يتم منح نقطة للفريق الآخر.</li>
        <li>اللاعبون لا يمكنهم لمس الشبكة أو تجاوز خط منتصف الملعب.</li>
        <li>تُحتسب النقطة للفريق إذا لم يتمكن الفريق المنافس من إعادة الكرة بطريقة قانونية.</li>
        </ul>
      </section>

      <section id="famous-players">
  <h2>أشهر اللاعبين</h2>
  <ul>
    <li>كارتش كيراي - يُعتبره العديد من الناس أفضل لاعب كرة طائرة على مر العصور، وقد فاز بثلاثة ألقاب أولمبية مع فريق الولايات المتحدة.</li>
    <li>سيرجي تيتيوخين - لاعب كرة الطائرة الروسي الذي لعب في أربع ألعاب أولمبية وفاز بالميدالية الذهبية أربع مرات.</li>
    <li>جيبا - لاعب كرة الطائرة البرازيلي الذي فاز بالعديد من البطولات العالمية والأولمبية.</li>
    <li>كونستانتين برينياخوف - لاعب كرة طائرة روسي، معروف بمهاراته الدفاعية والهجومية القوية.</li>
  </ul>
</section>


        <section id="clubs">
        <Sportclub />
      </section>
    </div>
  );
};
export default Volleyball;