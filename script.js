// 間違えた回数をカウントする変数
let incorrectCount = 0;
// 正解の文字列をここで設定
const correctAnswer = '夢';
const maxAttempts = 3;

// HTMLの読み込みが完了したら実行
document.addEventListener('DOMContentLoaded', () => {
    const submitButton = document.getElementById('submit-button');
    const answerBox = document.getElementById('answer-box');
    const resultMessage = document.getElementById('result-message');

    // 送信ボタンがクリックされた時の処理
    submitButton.addEventListener('click', () => {
        const inputAnswer = answerBox.value;

        // ヒント処理
        if (inputAnswer === 'ヒント') {
            resultMessage.textContent = '逆に言えば、「身がない」からこそ完成するのだ。';
            resultMessage.className = 'correct';
            return;
        }

        if (inputAnswer === correctAnswer) {
            // 正解時の処理
            const now = new Date(); // 現在の日時を取得
            const year = now.getFullYear();
            const month = now.getMonth() + 1; // getMonth()は0から始まるため+1する
            const date = now.getDate();
            const hour = now.getHours();
            const minute = now.getMinutes();
            const second = now.getSeconds();

            // 時刻をフォーマット
            const formattedTime = `${year}年${month}月${date}日 ${hour}時${minute}分${second}秒`;

            resultMessage.textContent = `正解！おめでとう！🎉\n正解時刻: ${formattedTime}`;
            resultMessage.className = 'correct';

            // 入力欄とボタンを無効化
            answerBox.disabled = true;
            submitButton.disabled = true;
        } else {
            // 不正解時の処理
            incorrectCount++;
            if (incorrectCount >= maxAttempts) {
                resultMessage.textContent = `残念、3回間違えました。これ以上入力できません。`;
                resultMessage.className = 'incorrect';
                answerBox.disabled = true;
                submitButton.disabled = true;
            } else {
                const remainingAttempts = maxAttempts - incorrectCount;
                resultMessage.textContent = `不正解です。残り${remainingAttempts}回挑戦できます。`;
                resultMessage.className = 'incorrect';
            }
        }
    });
});