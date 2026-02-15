document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('phq9-form');
    const resultDiv = document.getElementById('result');

    form.addEventListener('submit', (event) => {
        event.preventDefault(); // منع إرسال النموذج وتحديث الصفحة

        let totalScore = 0;
        const formData = new FormData(form);

        for (let i = 1; i <= 9; i++) {
            const value = formData.get(`q${i}`);
            if (value) {
                totalScore += parseInt(value, 10);
            }
        }

        displayResult(totalScore);
    });

    function displayResult(score) {
        let interpretation = '';
        let advice = '<strong>ملاحظة هامة:</strong> هذا الاختبار هو أداة فحص أولية ولا يغني عن التشخيص الطبي. يرجى استشارة أخصائي رعاية صحية لتقييم دقيق.';

        if (score >= 0 && score <= 4) {
            interpretation = 'لا توجد أعراض اكتئاب أو أعراض خفيفة جدًا.';
        } else if (score >= 5 && score <= 9) {
            interpretation = 'اكتئاب خفيف.';
        } else if (score >= 10 && score <= 14) {
            interpretation = 'اكتئاب متوسط.';
        } else if (score >= 15 && score <= 19) {
            interpretation = 'اكتئاب متوسط الشدة.';
        } else if (score >= 20 && score <= 27) {
            interpretation = 'اكتئاب شديد.';
        }

        resultDiv.innerHTML = `
            <p>مجموع نقاطك هو: <strong>${score}</strong></p>
            <p>التفسير: ${interpretation}</p>
            <hr>
            <p><small>${advice}</small></p>
        `;

        resultDiv.style.display = 'block';
        resultDiv.scrollIntoView({ behavior: 'smooth' });
    }
});
