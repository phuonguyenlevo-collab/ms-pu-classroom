# Sinh bai/bat-coc/g9u7.js từ bảng Word forms của bài Unit 7 lớp 9
import json,os
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/bai/'
s=open(R+'mBZx610YdKbJXcb4V0rxbe/data.js').read();i=s.find('"fam": [[')+7
fam=json.JSONDecoder().raw_decode(s[i:])[0]
j=s.find('"wfm":');wfm=json.JSONDecoder().raw_decode(s[j+6:].lstrip())[0] if j>0 else json.load(open(R+'../tools/unit7_g9/wfm.json'))
# Game toàn tiếng Anh: bỏ nghĩa tiếng Việt, dùng nghĩa tiếng Anh ngắn; ghi chú trong ngoặc → (*) = không dùng làm đáp án
import re
EN=dict(x.split('|') for x in '''naturalize|make someone a citizen of a new country
nature|plants, animals and everything not made by people
naturalization|becoming a citizen of a new country
naturalist|a person who studies plants and animals
natural|coming from nature, not made by people
unnatural|not normal; not from nature
supernatural|that science cannot explain, like ghosts
naturally|in a normal or natural way
unnaturally|in a way that is not normal
admire|think someone or something is very good
admiration|a feeling of great respect and liking
admirer|a person who admires someone or something
admirable|that people should admire
admiring|showing that you admire someone
admirably|in a way people admire
admiringly|in a way that shows you admire someone
preserve|keep something safe or in good condition
preservation|keeping something safe or in good condition
preservationist|a person who works to protect old places or nature
preserved|kept in good condition
preservable|that can be kept in good condition
preservative (*)|something added to food to keep it fresh
destroy|damage something so badly it is gone
destruction|the act of destroying something
destroyer|a person or thing that destroys
destructive|causing a lot of damage
indestructible|impossible to destroy
destructively|in a way that causes a lot of damage
sustain|make something continue for a long time
sustainability|the ability to continue without harming nature
sustainable|that can continue without harming nature
unsustainable|that cannot continue for long
sustainably|in a way that does not harm nature
unsustainably|in a way that cannot continue for long
diversify|add more different kinds
diversity|many different kinds of people or things
biodiversity|many different kinds of plants and animals
diversification|the act of adding more different kinds
diverse|very different from each other
diversified|made of many different kinds
diversely|in many different ways
endanger|put someone or something in danger
danger|the chance that something bad will happen
dangerous|that can hurt you; not safe
endangered|in danger of disappearing for ever
dangerously|in a way that is not safe
explore|travel around a place to learn about it
exploration|travelling around a place to learn about it
explorer|a person who explores unknown places
exploratory|done to find out more about something
unexplored|not visited or studied yet
access@1|get into a place, or open and use something
access|a way to enter a place or use something
accessibility|how easy a place is to reach or use
inaccessibility|being very hard to reach or use
accessible|easy to reach or use
inaccessible|very hard to reach or use
accessibly|in a way that is easy to reach or use
attract|make people want to come or look
attraction|an interesting place or thing to see
attractiveness|being nice to look at or interesting
attractive|nice to look at; interesting
unattractive|not nice to look at
attractively|in a way that looks nice
environment|the natural world around us
environmentalist|a person who works to protect the environment
environmental|about the environment
environmentally (-friendly)|in a way connected with the environment
contribute|give something to help
contribution|something you give or do to help
contributor|a person who gives something to help
contributory|helping to cause a result
locate|find where something is
location|the place where something is
located|in a particular place
permit@1|let someone do something
permission|when someone says you may do something
permit (*)|an official paper that lets you do something
permissible|allowed
possess|have or own something
possession|something that you own
possessor|a person who owns something
possessive|not wanting to share people or things
possessively|in a way that shows you do not want to share
hesitate|stop for a moment before you act or speak
hesitation|a short stop because you are not sure
hesitant|slow to act because you are not sure
hesitantly|in a way that shows you are not sure
risk@1|do something although it may go wrong
risk|the chance that something bad may happen
risky|that may go wrong; not safe
riskily|in a way that may be dangerous
magnificence|being very beautiful and impressive
magnificent|very beautiful and impressive
magnificently|in a very beautiful, impressive way
charm@1|please someone and make them like you
charm|a pleasing quality that people like
charming|very pleasant and attractive
charmingly|in a very pleasant way
slip|slide by accident and nearly fall
slipperiness|being wet or smooth and easy to slip on
slippery|wet or smooth and easy to slip on
urge|try hard to make someone do something
urgency|the need to act very quickly
urgent|needing action right now
urgently|in a way that needs action right now
afford|have enough money for something
affordability|being cheap enough for people to buy
affordable|cheap enough for people to buy
unaffordable|too expensive for people to buy
affordably|at a price people can pay
erupt|(of a volcano) throw out fire and rock
eruption|when a volcano erupts
eruptive|connected with a volcano erupting
nomadism|the way of life of nomads
nomad|a person who moves from place to place to live
nomadic|moving from place to place to live
annual (*)|a book that comes out once a year
annual|happening once every year
annually|once every year'''.split('\n'))
nt=lambda w:re.sub(r'\([^)]*[^\x00-\x7f][^)]*\)','(*)',w)
fam=[[nt(c) for c in r] for r in fam]
assert {nt(k) for k in wfm}==set(EN),{nt(k) for k in wfm}^set(EN)
wfm=EN
d={'id':'g9u7','title':'English 9 · Unit 7 · Natural Wonders','lesson':'g9-u7-natural-wonders','back':'../mBZx610YdKbJXcb4V0rxbe/','audio':'../mBZx610YdKbJXcb4V0rxbe/audio/','fam':fam,'wfm':wfm}
open(R+'bat-coc/g9u7.js','w').write('/* Bộ từ word form cho game Bắt cóc (sinh bằng tools/bat_coc/data_g9u7.py). Mỗi họ từ: [gốc, động từ, danh từ, người, tính từ, trạng từ] */\nwindow.BC_DATA='+json.dumps(d,ensure_ascii=False,indent=0)+';\n')
print(len(fam),len(wfm))
