const books = [
  ['Genesis',50,'OT'],['Exodus',40,'OT'],['Leviticus',27,'OT'],['Numbers',36,'OT'],['Deuteronomy',34,'OT'],['Joshua',24,'OT'],['Judges',21,'OT'],['Ruth',4,'OT'],['1 Samuel',31,'OT'],['2 Samuel',24,'OT'],['1 Kings',22,'OT'],['2 Kings',25,'OT'],['1 Chronicles',29,'OT'],['2 Chronicles',36,'OT'],['Ezra',10,'OT'],['Nehemiah',13,'OT'],['Esther',10,'OT'],['Job',42,'OT'],['Psalms',150,'OT'],['Proverbs',31,'OT'],['Ecclesiastes',12,'OT'],['Song of Solomon',8,'OT'],['Isaiah',66,'OT'],['Jeremiah',52,'OT'],['Lamentations',5,'OT'],['Ezekiel',48,'OT'],['Daniel',12,'OT'],['Hosea',14,'OT'],['Joel',3,'OT'],['Amos',9,'OT'],['Obadiah',1,'OT'],['Jonah',4,'OT'],['Micah',7,'OT'],['Nahum',3,'OT'],['Habakkuk',3,'OT'],['Zephaniah',3,'OT'],['Haggai',2,'OT'],['Zechariah',14,'OT'],['Malachi',4,'OT'],
  ['Matthew',28,'NT'],['Mark',16,'NT'],['Luke',24,'NT'],['John',21,'NT'],['Acts',28,'NT'],['Romans',16,'NT'],['1 Corinthians',16,'NT'],['2 Corinthians',13,'NT'],['Galatians',6,'NT'],['Ephesians',6,'NT'],['Philippians',4,'NT'],['Colossians',4,'NT'],['1 Thessalonians',5,'NT'],['2 Thessalonians',3,'NT'],['1 Timothy',6,'NT'],['2 Timothy',4,'NT'],['Titus',3,'NT'],['Philemon',1,'NT'],['Hebrews',13,'NT'],['James',5,'NT'],['1 Peter',5,'NT'],['2 Peter',3,'NT'],['1 John',5,'NT'],['2 John',1,'NT'],['3 John',1,'NT'],['Jude',1,'NT'],['Revelation',22,'NT']
].map(([name,chapters,testament],i)=>({name,chapters,testament,id:i+1}));

const summaries = {
  'Genesis 1':'God creates the heavens, the earth, and every living thing.',
  'Psalms 23':'The Lord is our shepherd, present in peace and in trouble.',
  'Psalms 46':'God is our refuge and strength; therefore we will not fear.',
  'Matthew 5':'Jesus teaches the shape of a life grounded in the kingdom of God.',
  'John 1':'The Word becomes flesh and dwells among us.',
  'John 3':'Jesus speaks of new birth, love, and life in the Son.',
  'Romans 8':'Life in the Spirit, hope in suffering, and the unbreakable love of God.',
  '1 Corinthians 13':'Love is the enduring measure of a faithful life.',
  'Philippians 4':'Rejoice, pray, think on what is good, and learn contentment.'
};

const devotionals = [
  {series:'Finding peace · Day 1',title:'The sacred work of slowing down',excerpt:'Stillness is not an escape from the world. It is how we learn to see the world—and God’s presence within it—more clearly.',verse:'Psalm 46:10',body:['Our lives reward speed. We move from one task to the next and sometimes call the blur faithfulness. Yet Scripture often shows God meeting people in wilderness, silence, sleep, and long walks.','“Be still” is not a demand to manufacture calm. It is an invitation to release the illusion that everything depends on us. In stillness we remember who God is—and who we are not.','Take two quiet minutes today. Set down the need to solve anything. Let your breathing become a small prayer: God, You are here. I am held.']},
  {series:'Living with purpose · Day 2',title:'Faithfulness in the small things',excerpt:'A meaningful life is usually built from ordinary acts of love repeated over time.',verse:'Luke 16:10',body:['We often imagine calling as one bright, unmistakable moment. More often, it looks like the next honest choice, the next generous word, the next unseen act of care.','God is not waiting for a more impressive version of your life. The ground beneath your feet is already holy ground when it is offered in love.','Ask: What small act of faithfulness is mine to do today? Then do only that, without needing it to look important.']},
  {series:'Learning trust · Day 3',title:'Enough light for the next step',excerpt:'You do not need the whole map to walk faithfully through today.',verse:'Psalm 119:105',body:['A lamp does not illuminate the whole road. It gives enough light for the next few feet. This can feel frustrating when we want certainty, but it can also become a way of walking closely with God.','Guidance often arrives as daily bread, not a lifetime supply. Pay attention to the clarity you have been given instead of demanding the clarity you have not.','Name the next faithful step. Let tomorrow remain in God’s care.']},
  {series:'Practicing grace · Day 4',title:'The courage to begin again',excerpt:'Grace makes room for honest endings and hopeful beginnings.',verse:'Lamentations 3:22–23',body:['Beginning again does not erase what happened. It tells the truth that failure, grief, and fatigue do not get the final word.','The mercies of God are new not because yesterday was insignificant, but because love remains present today. You can return without pretending.','Where do you need a fresh beginning? Offer that place to God without rehearsing your shame.']}
];

devotionals.push(
  {series:'Quiet courage - Day 5',title:'When you feel afraid',excerpt:'Courage is not the absence of fear; it is fear held inside the presence of God.',verse:'Isaiah 41:10',body:['Fear often tries to make the future feel larger than God. It speaks in what-ifs and worst cases, asking us to build a home inside anxiety.','God does not shame us for being afraid. Again and again, Scripture answers fear with presence: I am with you. I will strengthen you. I will help you.','Today, name one fear honestly. Then place beside it one truth about God. Let courage begin there.']},
  {series:'Daily mercy - Day 6',title:'Mercy for the messy middle',excerpt:'God is not only present at clean beginnings and happy endings. He meets us in the middle.',verse:'Hebrews 4:16',body:['The middle of a story can feel unfinished, awkward, and hard to explain. We know where we have been, but not yet what God is making.','Grace gives us permission to come to God before everything is resolved. We do not have to polish our prayers before they are heard.','Bring God the unresolved part today. Ask for mercy that is practical, near, and enough for the next hour.']},
  {series:'Rooted love - Day 7',title:'Loving people without losing yourself',excerpt:'Faithful love can be tender and wise at the same time.',verse:'Ephesians 4:15',body:['Some of us learned to call exhaustion love. Some learned to keep peace by disappearing. But biblical love tells the truth and seeks what is good.','Jesus shows compassion with clarity. He moves toward people, but He is not ruled by every demand placed on Him.','Ask God for a love that is warm, honest, and wise. One that can say yes freely and no faithfully.']},
  {series:'Hope in waiting - Day 8',title:'When the answer is not here yet',excerpt:'Waiting can become a place where trust grows roots.',verse:'Psalm 27:14',body:['Waiting is difficult because it asks us to live without the relief of control. We want the answer, the healing, the open door, the clear sign.','But waiting with God is not empty space. It is a place where endurance, honesty, and hope can be formed.','What are you waiting for? Hold it before God without pretending it is easy. Ask for strength to wait with hope.']},
  {series:'Made new - Day 9',title:'You are not your worst moment',excerpt:'Grace tells a truer story than shame.',verse:'2 Corinthians 5:17',body:['Shame likes to reduce a whole person to one failure, one season, one wound, or one label. Grace refuses that shrinking story.','In Christ, new creation is not a motivational slogan. It is a deep reality: God is making all things new, including us.','Where have you mistaken shame for truth? Ask God to help you receive the name beloved again.']},
  {series:'Open hands - Day 10',title:'The freedom of surrender',excerpt:'Surrender is not giving up; it is giving what we cannot control back to God.',verse:'Proverbs 3:5-6',body:['Control can feel responsible, but it often becomes a heavy form of fear. We grip outcomes, people, timing, and plans until our souls ache.','Surrender begins with honesty: God, this matters to me, and I cannot carry it by myself.','Open your hands for a moment. Name one thing you are releasing into God’s wisdom and care.']},
  {series:'Everyday worship - Day 11',title:'Holiness in ordinary work',excerpt:'God can meet you in dishes, emails, errands, classrooms, and quiet service.',verse:'Colossians 3:23',body:['We sometimes divide life into spiritual and ordinary categories. But Scripture keeps inviting us to offer our whole lives to God.','Small tasks can become places of worship when they are done with love, gratitude, and integrity.','Choose one ordinary task today and do it as an offering. Let faithfulness be simple.']},
  {series:'Peace practices - Day 12',title:'Guarding your mind with what is good',excerpt:'Peace grows when we learn what to give our attention to.',verse:'Philippians 4:8',body:['Our attention shapes our inner life. What we rehearse, replay, and consume often becomes the atmosphere we live inside.','Paul does not tell us to ignore pain. He invites us to make room for what is true, honorable, just, pure, lovely, and worthy of praise.','Ask: What has been feeding my fear? What could feed my faith today?']},
  {series:'Friendship and grace - Day 13',title:'Being present for someone hurting',excerpt:'Sometimes love looks like staying near without trying to fix everything.',verse:'Romans 12:15',body:['When someone suffers, we may feel pressure to say the perfect thing. But grief rarely needs polished speeches. It needs presence.','Jesus wept with those who wept. He entered sorrow with compassion before moving toward resurrection.','Think of someone who needs care. Ask God for one simple way to be present with them this week.']},
  {series:'Wisdom for choices - Day 14',title:'The next faithful yes',excerpt:'Discernment often starts smaller than we expect.',verse:'James 1:5',body:['Big decisions can make every option feel heavy. We want certainty, but God often gives wisdom one step at a time.','Wisdom is not only information. It is a formed heart: patient, humble, courageous, and attentive to love.','Write down the decision you are facing. Then ask: Which next step looks most faithful today?']},
  {series:'Restored joy - Day 15',title:'Permission to receive joy',excerpt:'Joy is not shallow because pain exists. It is a gift that helps us endure.',verse:'Nehemiah 8:10',body:['Sometimes we feel guilty for joy when life is complicated. But joy is not denial. It is a sign that sorrow does not own the whole story.','The joy of the Lord strengthens us because it roots us in goodness deeper than circumstance.','Notice one small joy today. Receive it slowly, without apologizing for it.']},
  {series:'Prayer in real life - Day 16',title:'When you do not know what to pray',excerpt:'A prayer can begin with a sigh, a sentence, or silence.',verse:'Romans 8:26',body:['There are seasons when words feel too small or too tired. Prayer may feel impossible because the heart is full.','Scripture offers comfort: the Spirit helps us in weakness. God is not limited by our ability to explain ourselves.','Sit quietly for one minute. Let your breath become the prayer: Lord, have mercy. Lord, be near.']},
  {series:'Living forgiven - Day 17',title:'Letting grace reach the hidden place',excerpt:'God’s mercy is not afraid of the parts of us we avoid.',verse:'1 John 1:9',body:['Confession is not self-hatred. It is bringing truth into the light where mercy can meet it.','God’s forgiveness does not minimize sin; it breaks sin’s power to keep us hidden.','Ask God to show you one place where honesty could become freedom. Receive mercy there.']},
  {series:'Steady hope - Day 18',title:'Small faith is still faith',excerpt:'You do not need impressive faith to reach for God.',verse:'Mark 9:24',body:['Some days faith feels strong. Other days it feels like a thread. The good news is that faith depends on the faithfulness of God, not the size of our confidence.','A trembling prayer can still be a real prayer. A small yes can still be obedience.','Tell God where belief and unbelief are both present in you. Ask Him to meet you kindly there.']},
  {series:'Kingdom kindness - Day 19',title:'The quiet power of kindness',excerpt:'Kindness can become a small doorway for the love of God.',verse:'Ephesians 4:32',body:['Kindness is sometimes dismissed as soft, but it can be profoundly strong. It interrupts harshness, slows reaction, and makes room for dignity.','God’s kindness leads us toward repentance and renewal. When we practice kindness, we echo His heart.','Choose one concrete act of kindness today. Make it small enough to actually do.']},
  {series:'Held by God - Day 20',title:'You are seen',excerpt:'No hidden ache is hidden from God.',verse:'Psalm 139:1-3',body:['It is possible to be surrounded by people and still feel unseen. The soul longs to be known without having to perform.','Psalm 139 gives us this gift: God knows our sitting, rising, thoughts, paths, and ways. His knowledge is not cold surveillance; it is loving attention.','Let this truth rest over you today: you are seen by God, and you are not forgotten.']}
);

const devotionalSets = {
  peace:[
    ['Quiet in the storm','Peace is not pretending the storm is gone. It is learning Who is with you inside it.','John 14:27','the places where your heart feels unsettled'],
    ['A slower breath','Sometimes the first act of faith is to breathe and remember that God is near.','Psalm 4:8','the rush and pressure of today'],
    ['When worry circles back','God can meet the same fear as many times as it returns.','1 Peter 5:7','recurring anxious thoughts'],
    ['Held through the night','The dark is not dark to God, and the night is not outside His care.','Psalm 121:3-4','rest and sleep'],
    ['Peace for your body','Your body is not an interruption to prayer. It is part of the life God loves.','Matthew 11:28','weariness and tension'],
    ['The gift of enough','Today does not need tomorrow’s strength. Today needs today’s grace.','Matthew 6:34','living one day at a time'],
    ['After hard news','God’s peace can enter the room before answers do.','Psalm 46:1','fear after difficult news'],
    ['A guarded heart','Peace grows when you choose what gets access to your attention.','Philippians 4:7','protecting your inner life'],
    ['Letting quiet return','Stillness is not empty. It can be full of God’s presence.','Psalm 131:2','quieting your soul'],
    ['Safe in God’s care','You are not held by your ability to stay calm. You are held by God.','Isaiah 26:3','trusting God with your safety']
  ],
  purpose:[
    ['The work in front of you','Calling often begins with the next faithful thing, not the impressive thing.','Colossians 3:23','ordinary responsibilities'],
    ['Small gifts, real grace','What seems small in your hands can become generous in God’s hands.','1 Peter 4:10','using your gifts'],
    ['Faithful with today','Purpose becomes clearer when today is offered honestly.','Luke 16:10','today’s assignments'],
    ['Made on purpose','Your life is not accidental to God.','Ephesians 2:10','identity and calling'],
    ['When progress feels slow','Growth hidden underground is still growth.','Galatians 6:9','slow progress'],
    ['Serving without applause','God sees the love no one else notices.','Matthew 6:4','unseen service'],
    ['The courage to begin','You do not need perfect confidence to take a faithful first step.','Zechariah 4:10','starting something good'],
    ['Your limits are not failure','Limits can become invitations to depend on God.','2 Corinthians 12:9','energy, capacity, and rest'],
    ['Purpose in kindness','A meaningful life is often built from small acts of love.','Micah 6:8','daily kindness'],
    ['Called to become','God is forming you, not just using you.','Romans 12:2','spiritual growth']
  ],
  trust:[
    ['Enough light','God may not show the whole road, but He gives light for the next step.','Psalm 119:105','uncertain next steps'],
    ['When plans change','A changed plan is not the end of God’s presence.','Proverbs 16:9','unexpected turns'],
    ['Open hands again','Trust often looks like releasing the same thing more than once.','Proverbs 3:5-6','control and surrender'],
    ['Waiting with hope','Waiting is not wasted when God is forming trust within it.','Psalm 27:14','delays and unanswered prayers'],
    ['When you cannot see it yet','Faith can keep walking before the outcome is visible.','2 Corinthians 5:7','hidden outcomes'],
    ['God in the unknown','The unknown is not unknown to God.','Deuteronomy 31:8','fear of the future'],
    ['Remembering faithfulness','Looking back can give courage for what is ahead.','Lamentations 3:22-23','remembering past mercies'],
    ['Not alone in decisions','Wisdom is promised to those who ask.','James 1:5','discernment'],
    ['A steady foundation','Circumstances shift, but God’s character holds.','Hebrews 13:8','stability'],
    ['Trust after disappointment','Disappointment can be brought honestly into the care of God.','Psalm 62:8','hurt and unanswered hopes']
  ],
  relationships:[
    ['Words that heal','Gentle words can become small acts of restoration.','Proverbs 15:1','careful speech'],
    ['Love with wisdom','Love can be tender and truthful at the same time.','Ephesians 4:15','healthy boundaries'],
    ['Listening as love','Presence is one of the quiet languages of grace.','James 1:19','listening well'],
    ['Forgiveness and freedom','Forgiveness releases poison from the heart while still honoring wisdom.','Colossians 3:13','forgiveness'],
    ['Peace in your home','God cares about the atmosphere of the places where you live.','Romans 12:18','home and family'],
    ['When conflict is hard','Conflict can become a place for humility, repair, and truth.','Matthew 5:9','hard conversations'],
    ['Friendship that stays','Faithful friendship reflects the patience of God.','Proverbs 17:17','friendship'],
    ['Praying for someone difficult','Prayer can soften what bitterness hardens.','Matthew 5:44','difficult people'],
    ['Honoring others','Every person you meet carries dignity before God.','Romans 12:10','respect and humility'],
    ['Love that serves','Love becomes visible when it takes the shape of service.','Galatians 5:13','serving others']
  ]
};

Object.entries(devotionalSets).forEach(([category,items])=>{
  items.forEach(([title,excerpt,verse,focus],index)=>{
    devotionals.push({
      category,
      series:`${category[0].toUpperCase()+category.slice(1)} path - Day ${index+1}`,
      title,
      excerpt,
      verse,
      body:[
        `${excerpt} Scripture gives us language for ${focus}, not as a quick escape, but as an invitation to meet God there.`,
        `Bring this part of life into prayer today. Name it honestly, then listen for the quieter truth of God's presence, wisdom, and love.`,
        `Practice: write one sentence beginning with "God, help me..." and carry it with you through the day.`
      ]
    });
  });
});

const dailyVerses = [
  {ref:'Psalm 46:10',book:'Psalms',chapter:46,text:'Be still, and know that I am God.'},
  {ref:'John 3:16',book:'John',chapter:3,text:'For God so loved the world, that he gave his only begotten Son.'},
  {ref:'Psalm 23:1',book:'Psalms',chapter:23,text:'The Lord is my shepherd; I shall not want.'},
  {ref:'Romans 8:28',book:'Romans',chapter:8,text:'All things work together for good to them that love God.'},
  {ref:'Philippians 4:13',book:'Philippians',chapter:4,text:'I can do all things through Christ which strengtheneth me.'},
  {ref:'Proverbs 3:5',book:'Proverbs',chapter:3,text:'Trust in the Lord with all thine heart.'},
  {ref:'Isaiah 41:10',book:'Isaiah',chapter:41,text:'Fear thou not; for I am with thee.'},
  {ref:'Matthew 11:28',book:'Matthew',chapter:11,text:'Come unto me, all ye that labour and are heavy laden, and I will give you rest.'},
  {ref:'Psalm 119:105',book:'Psalms',chapter:119,text:'Thy word is a lamp unto my feet, and a light unto my path.'},
  {ref:'Jeremiah 29:11',book:'Jeremiah',chapter:29,text:'For I know the thoughts that I think toward you, saith the Lord.'},
  {ref:'1 Corinthians 13:13',book:'1 Corinthians',chapter:13,text:'And now abideth faith, hope, charity, these three; but the greatest of these is charity.'},
  {ref:'Joshua 1:9',book:'Joshua',chapter:1,text:'Be strong and of a good courage.'},
  {ref:'Psalm 27:1',book:'Psalms',chapter:27,text:'The Lord is my light and my salvation; whom shall I fear?'},
  {ref:'Micah 6:8',book:'Micah',chapter:6,text:'What doth the Lord require of thee, but to do justly, and to love mercy.'},
  {ref:'James 1:5',book:'James',chapter:1,text:'If any of you lack wisdom, let him ask of God.'},
  {ref:'1 Peter 5:7',book:'1 Peter',chapter:5,text:'Casting all your care upon him; for he careth for you.'},
  {ref:'Lamentations 3:23',book:'Lamentations',chapter:3,text:'They are new every morning: great is thy faithfulness.'},
  {ref:'Hebrews 11:1',book:'Hebrews',chapter:11,text:'Now faith is the substance of things hoped for.'},
  {ref:'Galatians 6:9',book:'Galatians',chapter:6,text:'Let us not be weary in well doing.'},
  {ref:'Psalm 139:14',book:'Psalms',chapter:139,text:'I will praise thee; for I am fearfully and wonderfully made.'},
  {ref:'Colossians 3:23',book:'Colossians',chapter:3,text:'And whatsoever ye do, do it heartily, as to the Lord.'},
  {ref:'2 Corinthians 5:17',book:'2 Corinthians',chapter:5,text:'If any man be in Christ, he is a new creature.'},
  {ref:'Ephesians 2:10',book:'Ephesians',chapter:2,text:'For we are his workmanship, created in Christ Jesus unto good works.'},
  {ref:'Romans 12:2',book:'Romans',chapter:12,text:'Be ye transformed by the renewing of your mind.'},
  {ref:'Psalm 121:2',book:'Psalms',chapter:121,text:'My help cometh from the Lord, which made heaven and earth.'},
  {ref:'Matthew 5:16',book:'Matthew',chapter:5,text:'Let your light so shine before men.'},
  {ref:'John 14:27',book:'John',chapter:14,text:'Peace I leave with you, my peace I give unto you.'},
  {ref:'Psalm 34:8',book:'Psalms',chapter:34,text:'O taste and see that the Lord is good.'},
  {ref:'Romans 15:13',book:'Romans',chapter:15,text:'Now the God of hope fill you with all joy and peace in believing.'},
  {ref:'Hebrews 13:8',book:'Hebrews',chapter:13,text:'Jesus Christ the same yesterday, and to day, and for ever.'},
  {ref:'Revelation 21:4',book:'Revelation',chapter:21,text:'And God shall wipe away all tears from their eyes.'}
];

const dailyWritingPrompts = [
  'Where did you notice grace today?',
  'What are you carrying that you can place in God’s hands?',
  'What small act of faithfulness is in front of you today?',
  'Where do you need peace to interrupt worry?',
  'What truth from Scripture do you want to remember today?',
  'Who can you love with patience today?',
  'What fear needs to be answered with God’s presence?',
  'Where have you seen God provide recently?',
  'What would it look like to slow down and listen today?',
  'What are you thankful for that you almost overlooked?',
  'Where do you need courage for the next step?',
  'What habit is shaping your heart right now?',
  'What do you need to forgive or release?',
  'Where is God inviting you to begin again?',
  'What does trust look like in this season?',
  'How can you serve someone quietly today?',
  'What part of your day needs more honesty in prayer?',
  'Where do you feel weary, and what kind of rest do you need?',
  'What good thing is God growing slowly in you?',
  'What would you tell God if you were not trying to sound polished?',
  'Where do you need wisdom before you act?',
  'What is one blessing hidden inside an ordinary moment?',
  'What boundary could help you love well?',
  'Where do you need to receive mercy instead of shame?',
  'What promise of God feels important today?',
  'How has your faith changed in the last week?',
  'What distraction is pulling your attention from what matters?',
  'What does hope look like for you today?',
  'Where can you choose kindness before being understood?',
  'What prayer keeps returning to your heart?',
  'What is one way you can move forward with open hands?'
];

const prayers = {
  rest:{title:'Release & Rest',subtitle:'An evening prayer',steps:['Become still. Let your shoulders soften.','God of peace, I release what I finished and what I could not finish.','Hold the people and problems I cannot carry through the night.','Give rest to my body, quiet to my mind, and trust to my heart.','I receive this day as enough. Amen.']},
  gratitude:{title:'A Grateful Heart',subtitle:'A prayer for anytime',steps:['Take one slow breath and notice that you are here.','Giver of every good gift, open my eyes to grace.','Thank You for the ordinary mercies I am tempted to overlook.','Make gratitude in me more than a feeling—make it a way of seeing.','For this breath, this moment, and Your presence: thank You. Amen.']},
  strength:{title:'Strength for Today',subtitle:'A morning prayer',steps:['Plant your feet and breathe deeply.','God, meet me in the day that is actually before me.','Give me courage for the hard thing, patience for the slow thing, and tenderness for the person before me.','Keep me from borrowing tomorrow’s trouble. Let today’s grace be enough.','Lead me in love. Amen.']}
};

Object.assign(prayers,{
  anxiety:{title:'When Anxiety Feels Loud',subtitle:'A prayer for peace',steps:['Take one slow breath. Name what feels heavy without judging yourself.','Lord, You see the thoughts racing through me and the fears I cannot quiet by force.','Be my refuge right here. Steady my body, calm my mind, and remind my heart that I am not alone.','Give me one next step, one honest breath, and enough peace for this moment.','Hold what I cannot control. Teach me to rest in Your care. Amen.']},
  family:{title:'For Home & Family',subtitle:'A prayer for relationships',steps:['Picture the people you are carrying in your heart.','God of love, bless my family and the people who feel like home to me.','Where there is tension, bring patience. Where there is distance, bring gentleness. Where there is joy, deepen gratitude.','Help me speak with kindness, listen with humility, and love without needing everything to be perfect.','Cover our home with grace, protection, and peace. Amen.']},
  work:{title:'Work, School & Calling',subtitle:'A prayer for purpose',steps:['Place your hands open for a moment, as if offering the work ahead.','God, meet me in my responsibilities, deadlines, classes, work, and choices.','Give me focus for what matters, integrity in what I do, and courage when the task feels bigger than me.','Help my effort become service, not just pressure. Let my gifts bless others.','Guide my steps and keep my heart grounded in You. Amen.']},
  healing:{title:'Healing & Hope',subtitle:'A prayer for pain or grief',steps:['Notice the places in you that need care: body, mind, memory, or heart.','Merciful God, come close to every wound, every ache, and every grief I am carrying.','Bring healing where healing is possible, comfort where the waiting is long, and hope where I feel worn thin.','Bless doctors, helpers, friends, and every quiet mercy that supports recovery.','Hold me tenderly today. Let Your love be near. Amen.']},
  forgiveness:{title:'Forgiveness & Mercy',subtitle:'A prayer for grace',steps:['Breathe in slowly. Let yourself be honest before God.','God of mercy, I bring You what I have done, what has been done to me, and what still hurts.','Forgive me where I have failed. Heal me where bitterness has taken root. Give me wisdom about what love and healthy boundaries require.','Teach me to release what poisons my heart without pretending the pain did not matter.','Make me free in Your grace. Amen.']},
  decisions:{title:'Big Decisions',subtitle:'A prayer for guidance',steps:['Name the decision before God as simply as you can.','Wise and loving God, I need clarity for the road ahead.','Quiet the noise around me so I can notice what is true, loving, and faithful.','Open the doors that lead toward life, close the doors that would pull me away, and give me peace for the next step.','Lead me with wisdom, patience, and trust. Amen.']}
});

const prayerTemplates = {
  peace:{title:'A prayer for peace',opening:'God of peace, meet me in the middle of what feels anxious or unsettled.',ask:'Steady my thoughts, calm my body, and help me remember that I do not have to carry this alone.',close:'Give me enough light and enough courage for this moment. Amen.'},
  family:{title:'A prayer for family and relationships',opening:'God of love, bless the people connected to my life and heart.',ask:'Bring patience where things are tense, honesty where things are hidden, and gentleness where words have become sharp.',close:'Help me love with wisdom, humility, and grace. Amen.'},
  work:{title:'A prayer for work, school, and purpose',opening:'Lord, be present in the responsibilities and opportunities in front of me.',ask:'Give me focus, discipline, creativity, and a heart that works with integrity instead of fear.',close:'Let what I do today become a faithful offering. Amen.'},
  healing:{title:'A prayer for healing and grief',opening:'Merciful God, come near to the places that hurt.',ask:'Bring comfort, healing, patient hope, and the support I need for this part of the journey.',close:'Hold me close when I feel weak, and remind me that Your love remains. Amen.'},
  guidance:{title:'A prayer for decisions and guidance',opening:'Wise God, I bring this decision before You.',ask:'Help me see clearly, choose faithfully, and notice the next right step without being ruled by fear.',close:'Lead me in peace, and give me courage to follow. Amen.'},
  gratitude:{title:'A prayer of gratitude and joy',opening:'Giver of every good gift, open my eyes to the grace already around me.',ask:'Teach me to receive joy without rushing past it, and to share goodness generously with others.',close:'For the mercies I can name and the ones I miss, thank You. Amen.'},
  government:{title:'A prayer for government and leaders',opening:'God of justice, wisdom, and mercy, I pray for the leaders, systems, and decisions that shape our communities and country.',ask:'Guide those in authority toward truth, humility, fairness, courage, and care for the vulnerable.',close:'Help me live as a faithful neighbor with wisdom, peace, and hope. Amen.'},
  struggles:{title:'A prayer for struggles in life',opening:'God who stays near in trouble, meet me in the struggles that feel heavy, confusing, or hard to explain.',ask:'Give me endurance for what I cannot quickly change, hope when I feel worn down, and courage to take one faithful step at a time.',close:'Hold me close, strengthen my heart, and remind me that I am not alone. Amen.'}
};

const prayerAdditions = {
  rest:'Settle the unfinished parts of my day and quiet the thoughts that keep reaching for control. Help me trust that Your care continues while I sleep, and that tomorrow will have mercy enough for tomorrow. Let my home, my mind, and my body become places of peace tonight.',
  gratitude:'Slow me down enough to notice the gifts I usually hurry past. Let gratitude soften complaint, comparison, and fear in me. Teach me to see ordinary blessings as signs of Your nearness, and help my thankful heart become generous toward the people around me.',
  strength:'When I feel stretched thin, remind me that strength does not have to look loud or impressive. Give me endurance for the work before me, humility when I need help, and courage to do the next faithful thing. Keep my heart steady, honest, and rooted in Your love.',
  anxiety:'When my thoughts run ahead of me, bring me back to this breath and this moment. Help me separate what is mine to do from what belongs in Your hands. Surround me with truth that is stronger than panic, and let Your peace become the ground beneath me.',
  family:'Help me notice the needs behind words, the hurt beneath reactions, and the love that is still worth protecting. Give our home patience in stressful moments and laughter where joy has felt thin. Teach me to love with both tenderness and wisdom.',
  work:'Keep me from measuring my worth only by what I finish or achieve. Give me excellence without pride, discipline without anxiety, and purpose without pressure. Let my work, school, choices, and responsibilities become places where faith is practiced in ordinary ways.',
  healing:'Be close in the slow parts of healing, especially when progress feels small or invisible. Give strength to those who care for me and patience to the parts of me that are tired of waiting. Let hope rise gently, and let me feel held even before everything is whole.',
  forgiveness:'Give me courage to tell the truth without living trapped inside the wound. Where I need to repent, make me honest and humble. Where I need to release resentment, make me free without forcing me to ignore wisdom, safety, or healthy boundaries.',
  decisions:'Help me listen beneath pressure, fear, and other people’s expectations. Give me a wise heart, clear counsel, and peace that does not depend on having every answer at once. If the path is not fully clear, show me the next faithful step and help me take it.'
,
  government:'Protect the hearts of leaders from pride, cruelty, corruption, and fear. Raise up people who seek justice, love mercy, and tell the truth even when it costs them. Bring wisdom to lawmakers, judges, public servants, local leaders, and all who carry responsibility for others. Teach citizens to seek the good of their neighbors without hatred taking root.',
  struggles:'Be present in the parts of life that feel exhausting, unfair, lonely, or uncertain. Help me not to give up when progress is slow or when I cannot see the full road ahead. Bring the right help, the right people, and the right strength at the right time. Let this struggle form patience, compassion, and deeper trust instead of bitterness.'
};

const devotionalExpansions = {
  peace:[
    'Peace in Scripture is not fragile denial. It is the deep steadiness of being held by God when circumstances still feel unresolved.',
    'As you sit with this passage, notice where your body feels hurried or guarded. Let that place become part of your prayer instead of something you hide.',
    'Today, practice returning to one short truth whenever anxiety rises: God is near, and this moment is not outside His care.'
  ],
  purpose:[
    'Purpose rarely arrives as one dramatic announcement. More often, it is revealed through repeated faithfulness, honest work, and love offered in ordinary places.',
    'God does not waste hidden seasons. What feels small, slow, or unseen can still become part of a life shaped by grace.',
    'Ask God to show you one concrete way to use what is already in your hands today.'
  ],
  trust:[
    'Trust is not pretending questions are gone. It is choosing to place those questions in the presence of a God whose character remains steady.',
    'Some clarity comes only while walking. The invitation is not always to understand the whole road, but to receive enough light for the next step.',
    'Name what you cannot control, then name one faithful action that is still yours to take.'
  ],
  relationships:[
    'Relationships become holy ground when truth and tenderness are allowed to live together. Love does not require pretending, disappearing, or controlling.',
    'God can teach us to listen without defensiveness, speak without cruelty, and set boundaries without losing compassion.',
    'Think of one relationship today and ask: what would patient, truthful love look like here?'
  ],
  default:[
    'Let this reading move slowly. A devotional is not only information to finish, but a doorway into attention, prayer, and response.',
    'Pay attention to the phrase that stays with you. Sometimes one sentence is enough for the Spirit to use throughout the day.',
    'Carry this into one ordinary choice, trusting that small obedience can become a quiet act of worship.'
  ]
};

const prayerVariationOpeners = [
  'Lord, I come to You honestly today.',
  'Father, meet me with mercy in this part of life.',
  'God, draw near to the situation I am carrying.',
  'Lord Jesus, lead my heart into Your peace.',
  'Holy Spirit, help me pray with trust and honesty.',
  'God of wisdom, steady me and guide me.',
  'Lord, I place this need before You.',
  'Father, help me remember that I am not alone.',
  'God, bring Your light into this moment.',
  'Lord, teach me to walk through this with faith.'
];

const prayerVariationClosers = [
  'Give me grace for the next step. Amen.',
  'Let Your peace guard my heart today. Amen.',
  'Help me live with courage, humility, and love. Amen.',
  'Hold what I cannot carry and guide what I can do. Amen.',
  'Make me attentive to Your presence and faithful in my response. Amen.',
  'Strengthen me with hope that lasts beyond this moment. Amen.',
  'Let wisdom, patience, and love shape my choices. Amen.',
  'Keep my heart grounded in truth and mercy. Amen.',
  'Lead me gently, clearly, and faithfully. Amen.',
  'May my life reflect Your goodness today. Amen.'
];

const translations = {
  kjv:{short:'KJV',name:'King James Version',file:'bible-kjv.js'}
};

const accountSessionKey='ff-current-email';
let currentEmail=localStorage.getItem(accountSessionKey)||'';
const accountStorageKey=key=>currentEmail?`${key}:${encodeURIComponent(currentEmail)}`:key;
function readStored(key,fallback){
  if(!currentEmail&&localStorage.getItem('ff-legacy-account-migrated'))return fallback;
  const raw=localStorage.getItem(accountStorageKey(key));
  return raw===null?fallback:raw;
}
function readJSON(key,fallback){
  try{return JSON.parse(readStored(key,JSON.stringify(fallback)))}catch{return fallback}
}
function storeValue(key,value){localStorage.setItem(accountStorageKey(key),String(value))}
function accountProfileKey(email=currentEmail){return `ff-account-profile:${encodeURIComponent(email)}`}
function getAccountProfile(email=currentEmail){
  if(!email)return {name:'',email:''};
  try{return {...JSON.parse(localStorage.getItem(accountProfileKey(email))||'{}'),email}}catch{return {name:'',email}}
}
function saveAccountProfile(name,email=currentEmail){
  if(!email)return;
  localStorage.setItem(accountProfileKey(email),JSON.stringify({name:name.trim(),email}));
}
function migrateLegacyAccountData(){
  if(!currentEmail)return;
  if(localStorage.getItem('ff-legacy-account-migrated'))return;
  ['ff-book','ff-chapter','ff-font','ff-reflection'].forEach(key=>{
    const userKey=accountStorageKey(key);
    if(localStorage.getItem(userKey)===null&&localStorage.getItem(key)!==null)localStorage.setItem(userKey,localStorage.getItem(key));
  });
  ['ff-saved','ff-notes','ff-highlights','ff-intentions'].forEach(key=>{
    const userKey=accountStorageKey(key);
    if(localStorage.getItem(userKey)===null&&localStorage.getItem(key)!==null)localStorage.setItem(userKey,localStorage.getItem(key));
  });
  localStorage.setItem('ff-legacy-account-migrated',currentEmail);
}

migrateLegacyAccountData();

const state = {
  bible:null,
  byChapter:new Map(),
  bibleCache:{},
  translation:'kjv',
  book:readStored('ff-book','John'),
  chapter:Number(readStored('ff-chapter','1')) || 1,
  font:Number(readStored('ff-font','20')) || 20,
  selectedVerse:null,
  saved:readJSON('ff-saved',[]),
  notes:readJSON('ff-notes',{}),
  highlights:readJSON('ff-highlights',{}),
  intentions:readJSON('ff-intentions',[])
};

const $ = (s,root=document)=>root.querySelector(s);
const $$ = (s,root=document)=>[...root.querySelectorAll(s)];
const persist = (key,value)=>localStorage.setItem(accountStorageKey(key),JSON.stringify(value));
let calendarCursor = new Date(new Date().getFullYear(),new Date().getMonth(),1);

function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),1800)}

function route(name){
  name = name || location.hash.slice(1) || 'today';
  if(!$('#view-'+name)) name='today';
  $$('.view').forEach(v=>v.classList.toggle('active',v.dataset.view===name));
  $$('.nav-item').forEach(n=>n.classList.toggle('active',n.dataset.route===name));
  $('#sidebar').classList.remove('open');
  if(location.hash.slice(1)!==name) history.replaceState(null,'','#'+name);
  if(name==='study'){renderWritingPrompt();renderNotes()}
  if(name==='calendar') renderCalendar();
  if(name==='today') renderTodayDaily();
}

function renderBooks(filter='',testament='all'){
  const list=$('#book-list');
  list.innerHTML=books.filter(b=>(testament==='all'||b.testament===testament)&&b.name.toLowerCase().includes(filter.toLowerCase())).map(b=>`<button class="${b.name===state.book?'active':''}" data-book="${b.name}">${b.name}<small>${b.chapters}</small></button>`).join('');
  $$('[data-book]',list).forEach(btn=>btn.onclick=()=>openChapter(btn.dataset.book,1));
}

function fillSelectors(){
  state.translation='kjv';
  const book=books.find(b=>b.name===state.book);
  $('#book-select').innerHTML=books.map(b=>`<option value="${b.name}" ${b.name===state.book?'selected':''}>${b.name}</option>`).join('');
  $('#chapter-select').innerHTML=Array.from({length:book.chapters},(_,i)=>`<option value="${i+1}" ${i+1===state.chapter?'selected':''}>Chapter ${i+1}</option>`).join('');
  const verses=state.byChapter?.get(`${book.id}-${state.chapter}`)||[];
  $('#verse-select').innerHTML=verses.length?verses.map(x=>`<option value="${x.v}">Verse ${x.v}</option>`).join(''):'<option>Verse</option>';
}

function normalizeBible(raw){
  state.byChapter=new Map();
  const rows=Array.isArray(raw)?raw:(raw.verses||raw.rows||raw.resultset?.row||[]);
  rows.forEach(row=>{
    if(Array.isArray(row.field)) row={b:row.field[1],c:row.field[2],v:row.field[3],t:row.field[4]};
    const b=Number(row.b ?? row.book ?? row.book_id), c=Number(row.c ?? row.chapter), v=Number(row.v ?? row.verse);
    const text=row.t ?? row.text ?? row.verse_text;
    if(!b||!c||!v||!text) return;
    const key=`${b}-${c}`;
    if(!state.byChapter.has(key)) state.byChapter.set(key,[]);
    state.byChapter.get(key).push({v,text:String(text)});
  });
  state.byChapter.forEach(v=>v.sort((a,b)=>a.v-b.v));
}

function loadLocalBibleScript(id,file){
  if(window.FAITHFORGE_BIBLES?.[id]) return Promise.resolve(window.FAITHFORGE_BIBLES[id]);
  return new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.src=file.endsWith('.json')?file.replace('.json','.js'):file;
    script.onload=()=>window.FAITHFORGE_BIBLES?.[id]?resolve(window.FAITHFORGE_BIBLES[id]):reject(new Error('Bible script unavailable'));
    script.onerror=reject;
    document.head.appendChild(script);
  });
}

async function loadBible(){
  const edition=translations[state.translation];
  $('#bible-loading').classList.remove('hidden');
  $('#verses').innerHTML='';
  try{
    if(state.bibleCache[state.translation]){
      state.bible=state.bibleCache[state.translation];
    }else{
      try{
        if(location.protocol==='file:') throw new Error('Use bundled Bible script for local file preview');
        const response=await fetch(edition.file,{cache:'force-cache'});
        if(!response.ok) throw new Error('Bible JSON unavailable');
        state.bible=await response.json();
      }catch(fetchErr){
        state.bible=await loadLocalBibleScript(state.translation,edition.file);
      }
      state.bibleCache[state.translation]=state.bible;
    }
    normalizeBible(state.bible);
    renderChapter();
  }catch(err){
    $('#bible-loading').classList.add('hidden');
    $('#verses').innerHTML='<p class="empty-copy">The Bible file could not load. Make sure the full data folder is uploaded beside index.html, including the Bible .json and .js files.</p>';
  }
}

function renderChapter(){
  fillSelectors();renderBooks($('#book-search').value,$('.testament-tabs .active')?.dataset.testament||'all');
  const edition=translations[state.translation],book=books.find(b=>b.name===state.book), key=`${book.id}-${state.chapter}`;
  const verses=state.byChapter.get(key)||[];
  $('#chapter-title').textContent=`${state.book} ${state.chapter}`;
  $('#book-testament').textContent=book.testament==='OT'?'Old Testament':'New Testament';
  $('#translation-label').textContent=translations[state.translation].short;
  $('#sidebar-translation').textContent=translations[state.translation].name;
  $('#sidebar-availability').textContent='Public domain · Offline';
  $('#chapter-summary').textContent=summaries[`${state.book} ${state.chapter}`] || `Read and reflect on ${state.book}, chapter ${state.chapter}.`;
  $('#bible-loading').classList.toggle('hidden',Boolean(state.bible));
  $('#verses').style.fontSize=state.font+'px';
  $('#verses').innerHTML=verses.map(x=>{const ref=`${state.book} ${state.chapter}:${x.v}`,color=state.highlights[ref]||'',hasNote=Boolean(state.notes[ref]);return `<span class="verse ${hasNote?'has-note':''}" data-highlight="${color}" data-verse="${x.v}" data-text="${escapeHtml(x.text)}"><sup class="verse-number">${x.v}</sup>${escapeHtml(x.text)} </span>`}).join('');
  $$('.verse').forEach(v=>v.onclick=()=>openVerse(v));
  $('#prev-chapter').disabled=book.id===1&&state.chapter===1;
  $('#next-chapter').disabled=book.id===66&&state.chapter===book.chapters;
  storeValue('ff-book',state.book);storeValue('ff-chapter',state.chapter);
  $('#continue-title').textContent=`${state.book} ${state.chapter}`;
  $('#continue-subtitle').textContent=`Chapter ${state.chapter} of ${book.chapters}`;
  $('#reading-progress').style.width=Math.round(state.chapter/book.chapters*100)+'%';
}

function escapeHtml(str){const d=document.createElement('div');d.textContent=str;return d.innerHTML.replace(/"/g,'&quot;')}

function openChapter(book,chapter){state.book=book;state.chapter=Number(chapter);route('bible');$('#book-panel').classList.remove('open');renderChapter();$('.reader-main').scrollTo({top:0,behavior:'smooth'})}

function jumpToVerseNumber(number){
  const verse=$(`#verses [data-verse="${number}"]`);
  if(!verse) return;
  verse.scrollIntoView({behavior:'smooth',block:'center'});
  openVerse(verse);
}

function shiftChapter(delta){
  let index=books.findIndex(b=>b.name===state.book), chapter=state.chapter+delta;
  if(chapter<1&&index>0){index--;chapter=books[index].chapters}
  if(chapter>books[index].chapters&&index<books.length-1){index++;chapter=1}
  openChapter(books[index].name,chapter);
}

function openVerse(el){
  state.selectedVerse={key:`${state.book} ${state.chapter}:${el.dataset.verse}`,text:el.dataset.text};
  $('#note-reference').textContent=state.selectedVerse.key;
  $('#selected-verse-copy').textContent=`“${state.selectedVerse.text}”`;
  $('#note-input').value=state.notes[state.selectedVerse.key]||'';
  $$('.swatch').forEach(s=>s.classList.toggle('active',s.dataset.highlight===state.highlights[state.selectedVerse.key]));
  renderDrawerNotes();
  $('#notes-drawer').classList.add('open');
}

function saveNote(){
  if(!state.selectedVerse)return;
  const text=$('#note-input').value.trim();
  if(text){
    state.notes[state.selectedVerse.key]=text;
    upsertSavedNote(state.selectedVerse.key,state.selectedVerse.text,text);
  }else{
    delete state.notes[state.selectedVerse.key];
    removeSavedByKey(state.selectedVerse.key);
  }
  persist('ff-notes',state.notes);persist('ff-saved',state.saved);updateCounts();renderNotes();renderDrawerNotes();renderChapter();toast(text?'Note saved to library':'Note removed');
}

function upsertSavedNote(key,verseText,noteText){
  const existing=state.saved.findIndex(x=>x.key===key);
  const item={key,text:verseText,note:noteText,type:'note',translation:translations[state.translation].short};
  if(existing>=0) state.saved[existing]={...state.saved[existing],...item}; else state.saved.unshift(item);
}

function removeSavedByKey(key){
  state.saved=state.saved.filter(x=>x.key!==key);
}

function applyHighlight(color){
  if(!state.selectedVerse){toast('Select a verse first');return}
  if(color==='clear') delete state.highlights[state.selectedVerse.key]; else state.highlights[state.selectedVerse.key]=color;
  persist('ff-highlights',state.highlights);
  $$('.swatch').forEach(s=>s.classList.toggle('active',s.dataset.highlight===color&&color!=='clear'));
  renderChapter();toast(color==='clear'?'Highlight removed':'Verse highlighted');
}

function renderDrawerNotes(){
  const entries=Object.entries(state.notes).reverse();
  $('#drawer-notes-count').textContent=entries.length;
  $('#drawer-notes-list').innerHTML=entries.length?entries.map(([ref,text])=>`<button class="drawer-note" data-note-ref="${ref}"><strong>${ref}</strong><span>${escapeHtml(text)}</span></button>`).join(''):'<p class="empty-copy">Your notes will appear here.</p>';
  $$('[data-note-ref]').forEach(btn=>btn.onclick=()=>jumpToReference(btn.dataset.noteRef));
}

function jumpToReference(ref){
  const match=ref.match(/^(.+) (\d+):(\d+)$/);if(!match)return;
  openChapter(match[1],Number(match[2]));
  const verse=()=>$('#verses [data-verse="'+match[3]+'"]');
  if(verse())openVerse(verse());
}

function renderNotes(){
  if(!$('#notes-list')) return;
  const entries=Object.entries(state.notes).reverse();
  $('#notes-list').innerHTML=entries.length?entries.map(([ref,text])=>`<div class="note-item library-note"><button class="note-open" data-study-note-ref="${ref}"><strong>${ref}</strong><span>${escapeHtml(text)}</span></button><button class="delete-saved" data-delete-note="${ref}" aria-label="Delete note">Delete</button></div>`).join(''):'<p class="empty-copy">Select any verse in the Bible reader to add your first note.</p>';
  $$('[data-study-note-ref]').forEach(btn=>btn.onclick=()=>jumpToReference(btn.dataset.studyNoteRef));
  $$('[data-delete-note]').forEach(btn=>btn.onclick=()=>deleteNote(btn.dataset.deleteNote));
}

function saveVerse(item){
  const existing=state.saved.findIndex(x=>x.key===item.key);
  if(existing>=0){state.saved.splice(existing,1);toast('Removed from saved verses')}else{state.saved.push(item);toast('Verse saved')}
  persist('ff-saved',state.saved);updateCounts();if(state.bible)renderChapter();
}

function openSaved(){
  const content=state.saved.length?state.saved.map(x=>`<div class="note-item" style="margin-bottom:10px"><strong>${x.key}</strong><p>“${escapeHtml(x.text)}”</p></div>`).join(''):'<p>You have no saved verses yet. Open the Bible and tap any verse to begin.</p>';
  openModal(`<p class="eyebrow">My library</p><h1>Saved verses</h1>${content}`);
}

function updateCounts(){
  $('#saved-count').textContent=state.saved.length;
  if($('#notes-count')) $('#notes-count').textContent=Object.keys(state.notes).length;
}

function deleteSaved(key){
  const savedItem=state.saved.find(x=>x.key===key);
  removeSavedByKey(key);
  if(savedItem?.type==='note') delete state.notes[key];
  persist('ff-saved',state.saved);persist('ff-notes',state.notes);
  updateCounts();renderNotes();renderDrawerNotes();if(state.bible)renderChapter();
  closeModal();openSaved();toast('Deleted from saved');
}

function deleteNote(ref){
  delete state.notes[ref];removeSavedByKey(ref);
  persist('ff-notes',state.notes);persist('ff-saved',state.saved);
  updateCounts();renderNotes();renderDrawerNotes();if(state.bible)renderChapter();toast('Study note deleted');
}

function openSaved(){
  const content=state.saved.length?state.saved.map(x=>`<div class="note-item saved-library-item"><button class="note-open" data-saved-open="${x.key}"><strong>${x.key}${x.translation?` · ${x.translation}`:''}</strong><p>"${escapeHtml(x.text)}"</p>${x.note?`<span class="saved-note-copy">${escapeHtml(x.note)}</span>`:''}</button><button class="delete-saved" data-delete-saved="${x.key}" aria-label="Delete saved item">Delete</button></div>`).join(''):'<p>You have no saved verses or notes yet. Open the Bible, tap a verse, and save a note to begin.</p>';
  openModal(`<p class="eyebrow">My library</p><h1>Saved verses & notes</h1>${content}`);
  $$('[data-saved-open]').forEach(btn=>btn.onclick=()=>{closeModal();jumpToReference(btn.dataset.savedOpen)});
  $$('[data-delete-saved]').forEach(btn=>btn.onclick=()=>deleteSaved(btn.dataset.deleteSaved));
}

function dateStamp(date=new Date()){
  const year=date.getFullYear(), month=String(date.getMonth()+1).padStart(2,'0'), day=String(date.getDate()).padStart(2,'0');
  return `${year}-${month}-${day}`;
}

function dailyIndex(date=new Date()){
  const start=new Date(2026,0,1);
  const today=new Date(date.getFullYear(),date.getMonth(),date.getDate());
  return Math.max(0,Math.floor((today-start)/86400000));
}

function dailyForDate(date=new Date()){
  const index=dailyIndex(date);
  return {verse:dailyVerses[index%dailyVerses.length],devotionalIndex:index%devotionals.length,day:index+1,date};
}

function writingPromptForDate(date=new Date()){
  const index=dailyIndex(date);
  return dailyWritingPrompts[index%dailyWritingPrompts.length];
}

function reflectionKeyForDate(date=new Date()){
  return `ff-reflection-${dateStamp(date)}`;
}

function renderWritingPrompt(){
  const today=new Date(), key=reflectionKeyForDate(today);
  const prompt=$('#reflection-prompt'), label=$('#reflection-date-label'), input=$('#reflection-input'), status=$('#reflection-status');
  if(prompt) prompt.textContent=writingPromptForDate(today);
  if(label) label.textContent=`Today’s prompt · ${formatLongDate(today)}`;
  if(input){
    let saved=readStored(key,'');
    if(!saved&&readStored('ff-reflection','')&&!readStored('ff-reflection-daily-migrated','')){
      saved=readStored('ff-reflection','');
      storeValue(key,saved);
      storeValue('ff-reflection-daily-migrated',dateStamp(today));
    }
    input.value=saved;
  }
  if(status) status.textContent=readStored(key,'')?'Saved for today':'Private & saved locally';
  renderReflectionHistory();
}

function reflectionHistoryEntries(){
  if(!currentEmail&&localStorage.getItem('ff-legacy-account-migrated')) return [];
  const suffix=currentEmail?`:${encodeURIComponent(currentEmail)}`:'';
  const entries=[];
  for(let i=0;i<localStorage.length;i++){
    const key=localStorage.key(i);
    if(!key||!key.startsWith('ff-reflection-')) continue;
    if(key==='ff-reflection-daily-migrated'||key.startsWith('ff-reflection-daily-migrated')) continue;
    if(currentEmail&&!key.endsWith(suffix)) continue;
    if(!currentEmail&&key.includes(':')) continue;
    const date=key.replace(/^ff-reflection-/,'').replace(suffix,'');
    if(!/^\d{4}-\d{2}-\d{2}$/.test(date)) continue;
    const text=localStorage.getItem(key)||'';
    if(text.trim()) entries.push({date,text});
  }
  return entries.sort((a,b)=>b.date.localeCompare(a.date));
}

function renderReflectionHistory(){
  const list=$('#reflection-history');
  if(!list) return;
  const entries=reflectionHistoryEntries();
  list.innerHTML=entries.length?entries.map(item=>{
    const date=new Date(`${item.date}T00:00:00`);
    const preview=item.text.length>120?`${item.text.slice(0,120)}…`:item.text;
    return `<button class="reflection-history-item" data-reflection-date="${item.date}"><strong>${formatLongDate(date)}</strong><span>${escapeHtml(writingPromptForDate(date))}</span><p>${escapeHtml(preview)}</p></button>`;
  }).join(''):'<p class="empty-copy">Saved reflections will appear here.</p>';
  $$('[data-reflection-date]',list).forEach(btn=>btn.onclick=()=>openReflectionHistory(btn.dataset.reflectionDate));
}

function openReflectionHistory(date){
  const text=readStored(`ff-reflection-${date}`,'');
  const parsed=new Date(`${date}T00:00:00`);
  openModal(`<p class="eyebrow">Reflection history</p><h1>${formatLongDate(parsed)}</h1><h2>${escapeHtml(writingPromptForDate(parsed))}</h2><p>${escapeHtml(text).replace(/\n/g,'<br>')}</p>`);
}

function formatLongDate(date){
  return new Intl.DateTimeFormat('en-US',{weekday:'short',month:'short',day:'numeric'}).format(date);
}

function renderTodayDaily(){
  const daily=dailyForDate(new Date()), devotional=devotionals[daily.devotionalIndex];
  const quote=$('.hero-copy blockquote'), refLine=$('.hero-copy blockquote + p'), readButton=$('.hero-actions .button.cream'), saveButton=$('#save-daily');
  const heroActions=$('.hero-actions');
  if(false&&heroActions&&!heroActions.querySelector('[data-calendar-open]')){
    const calendarButton=document.createElement('button');
    calendarButton.className='button ghost';
    calendarButton.dataset.calendarOpen='true';
    calendarButton.innerHTML='Calendar <span>→</span>';
    calendarButton.onclick=()=>route('calendar');
    heroActions.appendChild(calendarButton);
  }
  if(quote) quote.textContent=`“${daily.verse.text}”`;
  if(refLine) refLine.innerHTML=`${daily.verse.ref} <span>·</span> KJV`;
  if(readButton){readButton.dataset.read=daily.verse.book;readButton.dataset.chapter=daily.verse.chapter}
  if(saveButton) saveButton.classList.toggle('saved',state.saved.some(x=>x.key===daily.verse.ref));
  const dayLabel=$('.devotional-image > span'), series=$('.devotional-copy .eyebrow'), title=$('.devotional-copy h2'), excerpt=$('.devotional-copy > p:not(.eyebrow)'), devButton=$('.devotional-feature [data-open-devotional]');
  if(dayLabel) dayLabel.textContent=`DAY ${String(daily.day).padStart(2,'0')}`;
  if(series) series.textContent=devotional.series;
  if(title) title.textContent=devotional.title;
  if(excerpt) excerpt.textContent=devotional.excerpt;
  if(devButton) devButton.dataset.openDevotional=daily.devotionalIndex;
}

function placeTodayDevotional(){
  const today=$('#view-today'), devotional=today?.querySelector('.devotional-feature'), journey=today?.querySelector('.journey-grid');
  if(!today||!devotional||!journey) return;
  const devotionalHeading=devotional.previousElementSibling, journeyHeading=journey.previousElementSibling;
  if(!devotionalHeading||!journeyHeading||devotionalHeading===journeyHeading) return;
  today.querySelector('.page-wrap').insertBefore(devotionalHeading,journeyHeading);
  today.querySelector('.page-wrap').insertBefore(devotional,journeyHeading);
}

function renderCalendar(){
  const grid=$('#daily-calendar'); if(!grid) return;
  const monthStart=new Date(calendarCursor.getFullYear(),calendarCursor.getMonth(),1), today=new Date();
  const daysInMonth=new Date(calendarCursor.getFullYear(),calendarCursor.getMonth()+1,0).getDate();
  const todayOnly=new Date(today.getFullYear(),today.getMonth(),today.getDate());
  const leadingBlanks=monthStart.getDay();
  $('#calendar-title').textContent=new Intl.DateTimeFormat('en-US',{month:'long',year:'numeric'}).format(monthStart);
  const weekdayHeader=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(day=>`<div class="calendar-weekday">${day}</div>`).join('');
  const blanks=Array.from({length:leadingBlanks},()=>'<div class="calendar-day blank" aria-hidden="true"></div>').join('');
  const days=Array.from({length:daysInMonth},(_,i)=>{
    const date=new Date(calendarCursor.getFullYear(),calendarCursor.getMonth(),i+1), daily=dailyForDate(date), devotional=devotionals[daily.devotionalIndex], future=date>todayOnly, isToday=dateStamp(date)===dateStamp(todayOnly);
    return `<article class="calendar-day ${future?'future':''} ${isToday?'today-cell':''}"><div class="calendar-date-row"><strong>${i+1}</strong></div><div class="calendar-entry"><h2>${daily.verse.ref}</h2><p>${escapeHtml(daily.verse.text)}</p><small>${escapeHtml(devotional.title)}</small></div><div class="calendar-actions"><button class="button ghost" data-calendar-read="${daily.verse.book}" data-calendar-chapter="${daily.verse.chapter}" ${future?'disabled':''}>Bible</button><button class="button dark" data-calendar-devotional="${daily.devotionalIndex}" ${future?'disabled':''}>Devotional</button></div></article>`;
  }).join('');
  grid.innerHTML=weekdayHeader+blanks+days;
  $$('[data-calendar-read]').forEach(btn=>btn.onclick=()=>openChapter(btn.dataset.calendarRead,btn.dataset.calendarChapter));
  $$('[data-calendar-devotional]').forEach(btn=>btn.onclick=()=>openDevotional(Number(btn.dataset.calendarDevotional)));
}

function renderStreak(){
  return;
}

function updateStreak(){
  return;
}

function openModal(html){$('#modal-content').innerHTML=html;$('#content-modal').classList.add('open');$('#content-modal').setAttribute('aria-hidden','false')}
function closeModal(){$('#content-modal').classList.remove('open');$('#content-modal').setAttribute('aria-hidden','true')}

function updateAccountButton(){
  const profile=getAccountProfile();
  const label=currentEmail?(profile.name||'Add name'):'Sign in';
  $$('.desktop-avatar,.mobile-header .avatar').forEach(btn=>{btn.textContent=label;btn.setAttribute('aria-label',currentEmail?`Signed in as ${label}`:'Sign in or sign up')});
}

function reloadAccountState(){
  migrateLegacyAccountData();
  state.translation='kjv';
  state.book=readStored('ff-book','John');
  state.chapter=Number(readStored('ff-chapter','1'))||1;
  state.font=Number(readStored('ff-font','20'))||20;
  state.selectedVerse=null;
  state.saved=readJSON('ff-saved',[]);
  state.notes=readJSON('ff-notes',{});
  state.highlights=readJSON('ff-highlights',{});
  state.intentions=readJSON('ff-intentions',[]);
  $('#notes-drawer').classList.remove('open');
  renderWritingPrompt();
  updateAccountButton();updateStreak();renderTodayDaily();renderBooks();fillSelectors();renderIntentions();renderNotes();renderDrawerNotes();updateCounts();loadBible();
}

function openAccount(){
  const profile=getAccountProfile();
  if(currentEmail&&!profile.name){
    openModal(`<p class="eyebrow">Faith Forward account</p><h1>Add your name</h1><p>Add your name so Faith Forward can show it at the top of the screen while keeping your saved info connected to ${escapeHtml(currentEmail)}.</p><form id="account-form" class="account-form"><label>Name<input id="account-name" type="text" placeholder="Your name" required></label><label>Email<input id="account-email" type="email" value="${escapeHtml(currentEmail)}" readonly></label><button class="button dark" type="submit">Save name</button><button class="button ghost" id="account-sign-out" type="button">Sign out</button></form>`);
    $('#account-form').onsubmit=e=>{e.preventDefault();connectAccount($('#account-name').value,$('#account-email').value)};
    $('#account-sign-out').onclick=signOutAccount;
    return;
  }
  if(currentEmail){
    openModal(`<p class="eyebrow">Faith Forward account</p><h1>${escapeHtml(profile.name||'Signed in')}</h1><p class="account-status">Signed in as ${escapeHtml(currentEmail)}. Your Faith Forward notes, saved verses, highlights, prayer list, reflection, and reading spot stay saved to this account on this device.</p><form id="account-form" class="account-form"><button class="button ghost" id="account-sign-out" type="button">Sign out</button></form>`);
    $('#account-sign-out').onclick=signOutAccount;
    return;
  }
  openModal(`<p class="eyebrow">Faith Forward account</p><h1>Sign in or sign up</h1><p>Enter your name and email so Faith Forward saves your information to your own account on this device.</p><form id="account-form" class="account-form"><label>Name<input id="account-name" type="text" placeholder="Your name" required></label><label>Email<input id="account-email" type="email" placeholder="you@example.com" required></label><button class="button dark" type="submit">Sign in or sign up</button></form>`);
  $('#account-form').onsubmit=e=>{e.preventDefault();connectAccount($('#account-name').value,$('#account-email').value)};
}

function connectAccount(name,email){
  name=name.trim();
  email=email.trim().toLowerCase();
  if(!name){toast('Enter your name');return}
  if(!email||!email.includes('@')){toast('Enter a real email');return}
  currentEmail=email;
  localStorage.setItem(accountSessionKey,currentEmail);
  saveAccountProfile(name,currentEmail);
  reloadAccountState();
  closeModal();
  toast('Signed in');
}

function signOutAccount(){
  localStorage.removeItem(accountSessionKey);
  currentEmail='';
  reloadAccountState();
  closeModal();
  toast('Signed out');
}

function openDevotional(index){
  const d=devotionals[index];
  openModal(`<p class="eyebrow">${d.series} · 6 min read</p><h1>${d.title}</h1><p><em>“${d.excerpt}”</em></p><h2>${d.verse}</h2>${d.body.map(p=>`<p>${p}</p>`).join('')}<h2>Prayer</h2><p>God, meet me in this word. Give me grace to notice Your presence and courage to live what I have received. Amen.</p>`);
}

function openDevotional(index){
  const d=devotionals[index];
  const extra=devotionalExpansions[d.category]||devotionalExpansions.default;
  const body=[...d.body,...extra];
  openModal(`<p class="eyebrow">${d.series} · 8 min read</p><h1>${d.title}</h1><p><em>“${d.excerpt}”</em></p><h2>${d.verse}</h2>${body.map(p=>`<p>${p}</p>`).join('')}<h2>Reflection</h2><p>What word, phrase, or invitation from this devotional feels most important to carry today?</p><h2>Prayer</h2><p>God, meet me in this word. Give me grace to notice Your presence, courage to respond with honesty, and patience to live what I have received one small step at a time. Amen.</p>`);
}

function renderDevotionals(filter='all'){
  const visible=devotionals.map((d,i)=>({...d,index:i})).filter(d=>filter==='all'||d.category===filter);
  $('#devotional-grid').innerHTML=visible.map(d=>`<article class="devotional-card" data-open-devotional="${d.index}"><div class="devotional-card-art">${d.series.toUpperCase()}</div><div class="devotional-card-copy"><p class="eyebrow">${d.verse} · 6 min</p><h2>${d.title}</h2><p>${d.excerpt}</p></div></article>`).join('');
}

function setDevotionalFilter(filter){
  $$('#devotional-filters button').forEach(btn=>btn.classList.toggle('active',btn.dataset.devotionalFilter===filter));
  renderDevotionals(filter);
}

function openPrayer(key){
  const p=prayers[key], prayerText=[...p.steps,prayerAdditions[key]].filter(Boolean).map(s=>escapeHtml(s)).join(' ');
  openModal(`<p class="eyebrow">${p.subtitle}</p><h1>${p.title}</h1><p class="prayer-paragraph">${prayerText}</p>`);
}

function generatePrayer(){
  const type=$('#generated-prayer-type').value;
  const detail=$('#generated-prayer-detail').value.trim();
  const template=prayerTemplates[type]||prayerTemplates.peace;
  const focus=detail?` Today I bring You this specifically: ${escapeHtml(detail)}.`:' You know the details I have not found words for yet.';
  const extra=prayerAdditions[type]||prayerAdditions.anxiety;
  const prayers=Array.from({length:10},(_,i)=>`${prayerVariationOpeners[i]} ${template.opening}${focus} ${template.ask} ${extra} ${prayerVariationClosers[i]}`);
  $('#generated-prayer-title').textContent=`10 ${template.title}`;
  $('#generated-prayer-copy').innerHTML=prayers.map((prayer,i)=>`<article class="generated-prayer-item"><h3>Prayer ${i+1}</h3><p>${prayer}</p></article>`).join('');
  $('#generated-prayer-output').hidden=false;
  $('#generated-prayer-output').scrollIntoView({behavior:'smooth',block:'nearest'});
  toast('10 prayers generated');
}

async function copyGeneratedPrayer(){
  const text=$('#generated-prayer-copy').textContent.trim();
  if(!text){toast('Generate a prayer first');return}
  try{
    await navigator.clipboard.writeText(text);
    toast('Prayer copied');
  }catch(err){
    toast('Select and copy the prayer text');
  }
}

function saveGeneratedPrayer(){
  const text=$('#generated-prayer-copy').textContent.trim();
  if(!text){toast('Generate a prayer first');return}
  state.intentions.push({text,done:false});
  persist('ff-intentions',state.intentions);
  renderIntentions();
  toast('Added to your prayer list');
}

function renderIntentions(){
  $('#prayer-list').innerHTML=state.intentions.map((x,i)=>`<div class="intention ${x.done?'done':''}"><button data-intention="${i}" aria-label="Mark prayed"></button><span>${escapeHtml(x.text)}</span></div>`).join('');
  $$('[data-intention]').forEach(btn=>btn.onclick=()=>{state.intentions[btn.dataset.intention].done=!state.intentions[btn.dataset.intention].done;persist('ff-intentions',state.intentions);renderIntentions()});
}

function init(){
  $('#today-date').textContent=new Intl.DateTimeFormat('en-US',{weekday:'long',month:'long',day:'numeric'}).format(new Date());
  updateStreak();
  placeTodayDevotional();
  renderTodayDaily();
  window.addEventListener('hashchange',()=>route());route();
  $$('.nav-item').forEach(a=>a.onclick=()=>route(a.dataset.route));
  $$('[data-route-button]').forEach(b=>b.onclick=()=>route(b.dataset.routeButton));
  $$('.desktop-avatar,.mobile-header .avatar').forEach(btn=>btn.onclick=openAccount);
  $('[data-continue]').onclick=()=>openChapter(state.book,state.chapter);
  $$('[data-read]').forEach(b=>b.onclick=()=>openChapter(b.dataset.read,b.dataset.chapter));
  $('#menu-button').onclick=()=>$('#sidebar').classList.toggle('open');
  if($('#books-button')) $('#books-button').onclick=()=>$('#book-panel').classList.add('open');
  $('#close-books').onclick=()=>$('#book-panel').classList.remove('open');
  $('#book-search').oninput=e=>renderBooks(e.target.value,$('.testament-tabs .active').dataset.testament);
  $$('.testament-tabs button').forEach(b=>b.onclick=()=>{$$('.testament-tabs button').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderBooks($('#book-search').value,b.dataset.testament)});
  $('#chapter-select').onchange=e=>openChapter(state.book,e.target.value);
  $('#book-select').onchange=e=>openChapter(e.target.value,1);
  $('#verse-select').onchange=e=>jumpToVerseNumber(e.target.value);
  $('#prev-chapter').onclick=()=>shiftChapter(-1);$('#next-chapter').onclick=()=>shiftChapter(1);
  $('#decrease-font').onclick=()=>{state.font=Math.max(16,state.font-1);storeValue('ff-font',state.font);renderChapter()};
  $('#increase-font').onclick=()=>{state.font=Math.min(28,state.font+1);storeValue('ff-font',state.font);renderChapter()};
  $('#close-notes').onclick=()=>$('#notes-drawer').classList.remove('open');$('#save-note').onclick=saveNote;
  $('#open-notes').onclick=()=>{renderDrawerNotes();$('#notes-drawer').classList.add('open')};
  $$('.swatch').forEach(s=>s.onclick=()=>applyHighlight(s.dataset.highlight));
  $('[data-open-saved]').onclick=openSaved;
  $('#save-daily').onclick=()=>{const daily=dailyForDate(new Date());saveVerse({key:daily.verse.ref,text:daily.verse.text,translation:'KJV',type:'verse'});renderTodayDaily()};
  $('#calendar-prev').onclick=()=>{calendarCursor=new Date(calendarCursor.getFullYear(),calendarCursor.getMonth()-1,1);renderCalendar()};
  $('#calendar-next').onclick=()=>{calendarCursor=new Date(calendarCursor.getFullYear(),calendarCursor.getMonth()+1,1);renderCalendar()};
  $$('[data-close-modal]').forEach(x=>x.onclick=closeModal);document.onkeydown=e=>{if(e.key==='Escape')closeModal()};
  $('#save-reflection').onclick=()=>{storeValue(reflectionKeyForDate(new Date()),$('#reflection-input').value);$('#reflection-status').textContent='Saved just now';renderReflectionHistory();toast('Reflection saved')};
  renderWritingPrompt();
  $$('[data-prayer]').forEach(x=>x.onclick=()=>openPrayer(x.dataset.prayer));
  $('#generated-prayer-form').onsubmit=e=>{e.preventDefault();generatePrayer()};
  $('#copy-generated-prayer').onclick=copyGeneratedPrayer;
  $('#save-generated-prayer').onclick=saveGeneratedPrayer;
  $$('#devotional-filters button').forEach(btn=>btn.onclick=()=>setDevotionalFilter(btn.dataset.devotionalFilter));
  $('#prayer-form').onsubmit=e=>{e.preventDefault();const input=$('#prayer-input');state.intentions.push({text:input.value.trim(),done:false});persist('ff-intentions',state.intentions);input.value='';renderIntentions();toast('Added to your prayer list')};
  document.addEventListener('click',e=>{const d=e.target.closest('[data-open-devotional]');if(d)openDevotional(Number(d.dataset.openDevotional))});
  updateAccountButton();renderBooks();fillSelectors();renderDevotionals();renderIntentions();renderNotes();renderDrawerNotes();updateCounts();loadBible();
}

init();
