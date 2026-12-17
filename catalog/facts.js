/* 특징 알려주기: 그림을 맞추면 이름 다음에 들려주는 짧은 문장 (화면에는 안 나오고 목소리로만).
   고치는 법: 따옴표 안의 글만 바꾸세요. [한국어, 영어] 한 쌍이 한 문장이고, 쌍을 더 넣으면 차례로 나옵니다.
   글 안에 작은따옴표(')를 쓰면 안 됩니다. 이 파일은 tools/convert_art.py가 건드리지 않습니다. */
BBP.facts = {
  // 자동차
  car:      [['바퀴가 네 개 있어요.', 'It has four wheels.'],            ['우리를 태워 줘요.', 'It takes us places.']],
  modely:   [['전기로 달려요.', 'It runs on electricity.'],              ['아주 조용히 달려요.', 'It drives very quietly.']],
  fire:     [['불을 꺼 줘요.', 'It helps put out fires.'],               ['긴 사다리가 있어요.', 'It has a long ladder.']],
  police:   [['우리를 지켜 줘요.', 'It helps keep us safe.'],            ['불빛이 반짝반짝해요.', 'Its lights flash.']],
  bus:      [['아이들을 학교에 데려다줘요.', 'It takes children to school.'], ['노란색이에요.', 'It is yellow.']],
  dump:     [['흙을 많이 실어요.', 'It carries lots of dirt.'],          ['짐칸을 올려서 흙을 쏟아요.', 'It tips up and dumps the dirt.']],
  digger:   [['땅을 파요.', 'It digs the ground.'],                      ['긴 팔이 있어요.', 'It has a long arm.']],

  // 동물
  dog:      [['꼬리를 살랑살랑 흔들어요.', 'It wags its tail.'],         ['냄새를 잘 맡아요.', 'It can smell very well.']],
  cat:      [['수염이 있어요.', 'It has whiskers.'],                     ['살금살금 걸어요.', 'It walks very softly.']],
  duck:     [['물에서 헤엄쳐요.', 'It swims in the water.'],             ['넓적한 부리가 있어요.', 'It has a flat beak.']],
  cow:      [['우유를 줘요.', 'It gives us milk.'],                      ['풀을 먹어요.', 'It eats grass.']],
  pig:      [['꼬리가 돌돌 말렸어요.', 'It has a curly tail.'],          ['코로 땅을 파요.', 'It digs with its nose.']],
  horse:    [['빨리 달려요.', 'It runs fast.'],                          ['꼬리가 길어요.', 'It has a long tail.']],
  sheep:    [['털이 복슬복슬해요.', 'It has woolly hair.'],              ['양털로 따뜻한 옷을 만들어요.', 'Its wool makes warm clothes.']],
  hen:      [['알을 낳아요.', 'It lays eggs.'],                          ['머리에 빨간 볏이 있어요.', 'It has a red comb on its head.']],
  rabbit:   [['귀가 아주 길어요.', 'It has long ears.'],                 ['깡충깡충 잘 뛰어요.', 'It can hop, hop, hop.']],
  lion:     [['갈기가 멋져요.', 'It has a big mane.'],                   ['큰 소리로 울어요.', 'It has a very loud roar.']],
  elephant: [['코가 아주 길어요.', 'It has a long trunk.'],              ['몸이 아주 커요.', 'It is very, very big.']],
  giraffe:  [['목이 아주 길어요.', 'It has a very long neck.'],          ['높은 나무의 잎을 먹어요.', 'It eats leaves from tall trees.']],
  zebra:    [['줄무늬가 있어요.', 'It has stripes.'],                    ['풀을 먹어요.', 'It eats grass.']],
  monkey:   [['나무를 잘 타요.', 'It climbs trees.'],                    ['꼬리가 길어요.', 'It has a long tail.']],
  bear:     [['겨울에 쿨쿨 자요.', 'It sleeps in the winter.'],          ['털이 북슬북슬해요.', 'It has thick fur.']],
  frog:     [['폴짝 멀리 뛰어요.', 'It can jump far.'],                  ['물가에 살아요.', 'It lives near the water.']],
  turtle:   [['등이 딱딱해요.', 'It has a hard shell.'],                 ['느릿느릿 걸어요.', 'It walks slowly.']],
  penguin:  [['헤엄을 잘 쳐요.', 'It swims very well.'],                 ['날지 못하는 새예요.', 'It is a bird that cannot fly.']],
  tiger: [['줄무늬가 멋져요.', 'It has stripes.'], ['헤엄도 잘 쳐요.', 'It is a good swimmer.']],
  squirrel: [['도토리를 좋아해요.', 'It likes acorns.'], ['꼬리가 크고 복슬복슬해요.', 'It has a big, bushy tail.']],
  raccoon: [['꼬리에 줄무늬가 있어요.', 'Its tail has stripes.'], ['밤에 돌아다녀요.', 'It comes out at night.']],
  fox: [['꼬리가 복슬복슬해요.', 'It has a fluffy tail.'], ['귀가 뾰족해요.', 'It has pointy ears.']],
  hippo: [['입이 아주 커요.', 'It has a very big mouth.'], ['물속에 있는 걸 좋아해요.', 'It likes to stay in the water.']],
  owl: [['밤에 깨어 있어요.', 'It is awake at night.'], ['눈이 크고 동그래요.', 'It has big, round eyes.']],
  butterfly: [['꽃을 좋아해요.', 'It likes flowers.'], ['날개가 예뻐요.', 'It has pretty wings.']],
  bee: [['꿀을 만들어요.', 'It makes honey.'], ['꽃을 찾아다녀요.', 'It flies from flower to flower.']],
  snail: [['등에 집이 있어요.', 'It carries its home.'], ['아주 천천히 가요.', 'It moves very slowly.']],

  // 하늘
  plane:    [['하늘을 높이 날아요.', 'It flies high in the sky.'],       ['날개가 있어요.', 'It has wings.']],
  heli:     [['날개가 빙글빙글 돌아요.', 'Its blades go round and round.'], ['하늘에 가만히 떠 있을 수 있어요.', 'It can stay still in the air.']],
  seaplane: [['물 위에 내려앉아요.', 'It lands on water.'],              ['앞에서 프로펠러가 돌아요.', 'Its propeller spins.']],
  balloon: [['따뜻한 공기로 떠올라요.', 'Hot air lifts it up.'], ['바구니에 타요.', 'We ride in the basket.']],
  rocket: [['우주로 날아가요.', 'It flies to space.'], ['아주아주 빨라요.', 'It is very, very fast.']],
  blimp: [['하늘을 천천히 날아요.', 'It floats slowly in the sky.'], ['커다란 풍선 같아요.', 'It looks like a big balloon.']],
  biplane: [['날개가 두 겹이에요.', 'It has two sets of wings.'], ['옛날 비행기예요.', 'It is an old-time airplane.']],
  drone: [['사람이 타지 않아요.', 'No one rides in it.'], ['카메라가 달려 있어요.', 'It has a camera.']],

  // 바다
  tug:      [['큰 배를 끌어 줘요.', 'It pulls big ships.'],              ['작지만 힘이 세요.', 'It is small but strong.']],
  ferry:    [['사람과 자동차를 태워요.', 'It carries people and cars.'], ['바다를 건너가요.', 'It goes across the sea.']],
  sail:     [['바람으로 가요.', 'The wind makes it go.'],                ['커다란 돛이 있어요.', 'It has big sails.']],
  submarine: [['물속으로 다녀요.', 'It goes under the water.'], ['동그란 창문이 있어요.', 'It has round windows.']],
  cargo: [['짐을 많이 실어요.', 'It carries lots of boxes.'], ['아주 큰 배예요.', 'It is a very big ship.']],
  speedboat: [['물 위를 빨리 달려요.', 'It goes fast on the water.'], ['뒤에 모터가 있어요.', 'It has a motor at the back.']],
  canoe: [['노를 저어서 가요.', 'We paddle to make it go.'], ['나무로 만들었어요.', 'It is made of wood.']],
  tallship: [['돛이 아주 많아요.', 'It has many sails.'], ['바람으로 가요.', 'The wind makes it go.']],

  // 바닷속
  whale: [['몸이 아주 커요.', 'It is very, very big.'], ['물을 뿜어요.', 'It blows water up high.']],
  octopus: [['다리가 여덟 개예요.', 'It has eight arms.'], ['몸이 말랑말랑해요.', 'Its body is soft.']],
  crab: [['옆으로 걸어요.', 'It walks sideways.'], ['큰 집게가 있어요.', 'It has big claws.']]
};
