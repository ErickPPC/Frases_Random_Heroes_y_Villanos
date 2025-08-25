import Card1 from './Components/Card1';
import Heroes from './Components/Heroes';
import Villian from './Components/Villian';
import { getRandomItem } from './Components/lib/utils';
import phraseHero from './data/phrase_hero.json';
import phraseVillian from './data/phrase_villian.json';
import { useState } from 'react';

// selecciono imagenes para, al darle click, me muestre la frase

const phraseH = [
	{ author: 'Batman', src: 'src/assets/img/Heroes/img_Batman.jpg' },
	{ author: 'Superman', src: 'src/assets/img/Heroes/img_Superman.jpg' },
	{ author: 'Ironman', src: 'src/assets/img/Heroes/img_Iroman.jpg' },
	{
		author: 'Spiderman',
		src: 'src/assets/img/Heroes/img_Spiderman.jpg',
	},
	{ author: 'Thor', src: 'src/assets/img/Heroes/img_Thor.jpg' },
];

const phraseV = [
	{ author: 'El Joker', src: 'src/assets/img/Villanos/img_Joker.jpg' },
	{
		author: 'Lex Luthor',
		src: 'src/assets/img/Villanos/img_LexLuthor.jpg',
	},
	{ author: 'Thanos', src: 'src/assets/img/Villanos/img_Thanos.jpg' },
	{ author: 'Duende Verde', src: 'src/assets/img/Villanos/img_DV.jpg' },
	{ author: 'Loki', src: 'src/assets/img/Villanos/img_Loki.jpg' },
];

function App() {
	const [hero, setHero] = useState(getRandomItem(phraseH));
	const [villian, setVillian] = useState(getRandomItem(phraseV));
	const [messaje, setMessaje] = useState({ author: '', phrase: '' });

	const reloadImg = () => {
		setHero(getRandomItem(phraseH));
		setVillian(getRandomItem(phraseV));
	};
	return (
		<>
			<Card1 messaje={messaje} reloadImg={reloadImg} />
			<Heroes hero={hero} phrases={phraseHero} setMessaje={setMessaje} />
			<Villian
				villian={villian}
				phrases={phraseVillian}
				setMessaje={setMessaje}
			/>
		</>
	);
}

export default App;
