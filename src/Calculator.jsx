import './App.css'
import React, { useState } from 'react';

// ボタンの配置を表す配列（記述順に表示）
const buttons = [
  '7', '8', '9', '/',
  '4', '5', '6', '*',
  '1', '2', '3', '-',
  '0', 'C', '=', '+'
];

export const Calculator = () => {
  // 表示欄（display）の状態管理（初期値は空文字）
  const [display, setDisplay] = useState('');

  // 計算を実行する関数
  const calculate = (expression) => {
    const validExpression = /^(\d+)([+\-*/])(\d+)$/;

    // 有効な式であるかチェック
    const match = expression.match(validExpression);
    if (!match) {
      throw new Error('無効な式です');
    }

    // 各データ（1つ目の整数・演算子・2つ目の整数）を取得
    const num1 = Number(match[1], 10);
    const operator = match[2];
    const num2 = Number(match[3], 10);

    // 計算処理
    switch (operator) {
      case '+':
        // return String(num1 + num2);
        return num1 + num2;
      case '-':
        // return String(num1 - num2);
        return num1 - num2;
      case '*':
        // return String(num1 * num2);
        return num1 * num2;
      case '/':
        if (num2 === 0) {
          throw new Error('0での除算はできません');
        }
        // return String(Math.floor(num1 / num2));
        return Math.floor(num1 / num2);
      default:
        throw new Error('無効な演算子です');
    }
  };

  // displayを更新するイベントハンドラ
  const handleClick = (btn) => {
    if (btn === 'C') {
      // クリアボタン: displayを''にクリア
      setDisplay('');
    } else if (btn === '=') {
      // イコールボタン: 計算を実行し、結果を設定。失敗時は「エラー」
      try {
        const result = calculate(display);
        setDisplay(result);
      } catch (e) {
        // setDisplay(e.message);
        setDisplay('エラー');
      }
    } else {
      // エラー表示中に他のボタンが押された場合はリセットして入力
      if (display === 'エラー') {
        setDisplay(btn);
      } else {
        // ボタン名を追加
        console.log('現在のdisplay:', display);
        // setDisplay((prev) => prev + btn);
        setDisplay((prev) => {
          console.log('現在のprev:', prev);
          return prev + btn
        });
      }
    }
  };

return (
    <div className="calculator-container">
      <h2>電卓アプリ</h2>
      <div className="display">{display}</div>
      <div className="button-grid">
        {buttons.map((btn) => (
          <button key={btn} onClick={() => handleClick(btn)}>
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Calculator;