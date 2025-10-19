// Задача 7. Згенерувати масив нагород (золота, срібна, бронзова медалі та грамота).
// Підрахувати кількість кожної з нагород.
// Використати enum. Можете і never якось застосувати

if (confirm('Почати тестування?')) {
    enum Reward {
        goldMedal = 'Золото',
        silverMedal = 'Срібло',
        bronzeMedal = 'Бронза',
        certificate = 'Грамота',
    }

    function getRandomNumber(min: number, max: number): number {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function getRandomReward(): Reward {
        const rewards = [Reward.goldMedal, Reward.silverMedal, Reward.bronzeMedal, Reward.certificate];
        return rewards[getRandomNumber(0, rewards.length - 1)];
    }

    const LENGTH = 20;
    const rewardsArray: Reward[] = Array.from({ length: LENGTH }, getRandomReward);

    let counts = {
        [Reward.goldMedal]: 0,
        [Reward.silverMedal]: 0,
        [Reward.bronzeMedal]: 0,
        [Reward.certificate]: 0,
    };

    for (const reward of rewardsArray) {
        counts[reward]++;
    };

    document.write(`
      <p>Загальна кількість нагород: ${LENGTH}</p>
      <ul>
        <li>${Reward.goldMedal}: ${counts[Reward.goldMedal]}</li>
        <li>${Reward.silverMedal}: ${counts[Reward.silverMedal]}</li>
        <li>${Reward.bronzeMedal}: ${counts[Reward.bronzeMedal]}</li>
        <li>${Reward.certificate}: ${counts[Reward.certificate]}</li>
      </ul>
      <p>Згенерований масив: 
       <br>[${rewardsArray.join(', ')}]</p>
    `);
}
