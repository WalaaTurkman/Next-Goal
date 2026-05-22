import React from 'react';
import './Generic.css';
import Sportclub from '../sportclub/SportClub'
const Swimming = () => {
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
        <h1>السباحة</h1>
        <h2>الوصف</h2>
        <p>
          <div className='imgg'>
          السباحة هي رياضة مائية تتضمن استخدام تقنيات مختلفة للتحرك عبر الماء. 
        تُعتبر أحد أشهر الرياضات الأولمبية.
          <img src='/assets/images/HomePageimg/السباحة.jpg'></img>
        </div>
        </p>
        
      </section>

      <section id="rules">
        <h2>القوانين</h2>
        <ul>
        <li>تشمل الأنماط: السباحة الحرة، سباحة الظهر، سباحة الصدر، والفراشة.</li>
        <li>يجب أن يبدأ السباق بقفزة صحيحة من المنصة.</li>
        <li>في سباحة الصدر والفراشة، يجب أن تلمس الجدار بكلتا اليدين عند الدوران.</li>
        <li>لا يُسمح بالخروج عن المسار المخصص للسباح.</li>
        <li>يُعتبر السباح خاسرًا إذا بدأ قبل صافرة الانطلاق.</li>
        </ul>
      </section>

      <section id="famous-players">
  <h2>أشهر اللاعبين</h2>
  <ul>
    <li>إيان ثورب - يُعتبر من أعظم السباحين في تاريخ الأولمبياد، وفاز بـ5 ميداليات ذهبية في السباحة.</li>
    <li>ألكسندر بوبوف - بطل أولمبي روسي في السباحة، وحائز على 4 ميداليات ذهبية في أولمبياد 1992 و1996.</li>
    <li>بيتر فان دن هوغنباند - سباح هولندي حاز على 3 ميداليات ذهبية في أولمبياد 2000 و2004.</li>
    <li>جوني فايسمولر - سباح أمريكي حاز على 5 ميداليات ذهبية في السباحة في أولمبياد 1924 و1928، وكان أيضًا نجمًا سينمائيًا شهيرًا.</li>
  </ul>
</section>


        <section id="clubs">
        <Sportclub />
      </section>
    </div>
  );
};

export default Swimming;