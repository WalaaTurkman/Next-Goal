import React from 'react';
import './Generic.css'
import Sportclub from '../sportclub/SportClub'
const TableTennis = () => {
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
        <h1>كرة تنس الطاولة</h1>
        <h2>الوصف</h2>
        <p>
          <div className='imgg'>
          تنس الطاولة تُلعب بين لاعبين (في الفردي) أو فريقين (في الزوجي). 
        الهدف هو تسجيل النقاط بضرب الكرة بالمضرب وإعادتها للطاولة بطريقة لا يمكن للمنافس إعادتها.
          <img src='/assets/images/HomePageimg/تنس الطاولة.jpg'></img>
        </div>
        </p>
        
      </section>

      <section id="rules">
        <h2>القوانين</h2>
        <ul>
        <li>يتم حسم المباراة على أساس أفضل 3 أو 5 أو 7 أشواط، وكل شوط يصل إلى 11 نقطة.</li>
        <li>يجب أن تضرب الكرة الطاولة في منطقة اللاعب المنافس بعد الإرسال.</li>
        <li>لا يُسمح للمضرب بلمس الشبكة أثناء اللعب.</li>
        <li>يتم التبديل بين الإرسال بعد كل نقطتين.</li>
        <li>يُمنح نقطة إذا فشل المنافس في إعادة الكرة بطريقة صحيحة.</li>
        </ul>
      </section>

      <section id="famous-players">
  <h2>أشهر اللاعبين</h2>
  <ul>
    <li>قوه يوي - لاعبة تنس طاولة صينية، تعتبر واحدة من أفضل لاعبات تنس الطاولة في التاريخ.</li>
    <li>إيشيرو أوجيمورا - لاعب ياباني مشهور في تنس الطاولة، فاز بالعديد من البطولات الدولية.</li>
    <li>تيمو بول - لاعب تنس طاولة ألماني، معروف بمهاراته المتميزة وفوزه بالعديد من البطولات الكبرى.</li>
    <li>تشانغ ينينغ - لاعبة تنس طاولة صينية، فازت بالعديد من البطولات العالمية والأولمبية.</li>
  </ul>
</section>


        <section id="clubs">
        <Sportclub />
      </section>
    </div>
  );
};
export default TableTennis;