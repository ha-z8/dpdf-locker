import { Link } from "react-router-dom";

function Terms() {
  return (
    <div className="legal-page" dir="rtl">

      <div className="legal-container">

        <Link to="/" className="back-link">
          ← العودة إلى dpdf locker
        </Link>

        <img
          src="/dpdf locker logo.png"
          alt="dpdf locker"
          className="legal-logo"
        />

        <h1>الشروط والأحكام</h1>

        <p className="updated">
          آخر تحديث: 14 أغسطس 2026
        </p>

        <section>
          <h2>1. قبول الشروط</h2>

          <p>
            باستخدامك لموقع dpdf locker فإنك
            توافق على الالتزام بهذه الشروط
            والأحكام.
          </p>
        </section>

        <section>
          <h2>2. استخدام الخدمة</h2>

          <p>
            يوفر dpdf locker أدوات لمعالجة
            ملفات PDF، بما في ذلك حماية الملفات
            بكلمة مرور وتغيير كلمة المرور
            وإزالتها.
          </p>
        </section>

        <section>
          <h2>3. مسؤولية المستخدم</h2>

          <p>
            يتحمل المستخدم مسؤولية الملفات التي
            يقوم بمعالجتها باستخدام الموقع
            ومسؤولية امتلاكه للحقوق والصلاحيات
            اللازمة لمعالجة تلك الملفات.
          </p>
        </section>

        <section>
          <h2>4. كلمات المرور</h2>

          <p>
            المستخدم مسؤول عن حفظ كلمات المرور
            التي يقوم بإنشائها. لا يستطيع
            dpdf locker استعادة كلمة مرور ملف
            في حال فقدانها.
          </p>
        </section>

        <section>
          <h2>5. الملفات</h2>

          <p>
            تتم معالجة الملفات محليًا داخل
            المتصفح في الوظائف التي تدعم
            المعالجة المحلية.
          </p>
        </section>

        <section>
          <h2>6. الاستخدام غير المشروع</h2>

          <p>
            يحظر استخدام الخدمة لأي غرض مخالف
            للأنظمة والقوانين المعمول بها أو
            لانتهاك حقوق الآخرين.
          </p>
        </section>

        <section>
          <h2>7. توفر الخدمة</h2>

          <p>
            قد يتم تحديث أو تعديل أو إيقاف بعض
            وظائف الموقع مؤقتًا أو دائمًا
            لأسباب تقنية أو تشغيلية.
          </p>
        </section>

        <section>
          <h2>8. حدود المسؤولية</h2>

          <p>
            يستخدم المستخدم الخدمة على مسؤوليته
            الخاصة، وينصح بالاحتفاظ بنسخة
            احتياطية من الملفات المهمة قبل
            معالجتها.
          </p>
        </section>

        <section>
          <h2>9. التعديلات</h2>

          <p>
            قد يتم تحديث هذه الشروط من وقت
            لآخر. استمرار استخدام الموقع بعد
            التحديث يعني الاطلاع على الشروط
            الجديدة وقبولها.
          </p>
        </section>

        <footer className="legal-footer">
          جميع الحقوق محفوظة ©{" "}
    {new Date().getFullYear()}{" "}
    |{" "}

    <a
      href="#"
      target=""
      rel="noopener noreferrer"
    >
      dpdf locker
    </a>
        </footer>

      </div>

    </div>
  );
}

export default Terms;