1) 
هو بيشوف العمليات اللي خلصت ولما الـ Call Stack يكون فاضي بيشغل الـ callbacks بتاعتها.


2)
الـ Libuv هي مكتبة معمولة بلغة C وNode.js بيستخدمها علشان يتعامل مع العمليات الـ Asynchronous.


3)
لما Node.js يقابله Asynchronous Operation زي قراءة ملف أو عملية Network  بيبعتها للـ Libuv علشان تتعامل معاها في الخلفية.

لما العملية تخلص الـ Callback بتاعها بيتحط في Queue.


4)
Call Stack:
ده المكان اللي بيتابع الـ JavaScript functions اللي شغالة حاليا.

Event Queue:
دي بتخزن الـ Callbacks اللي مستنية إنها تتنفذ.

Event Loop:
ده اللي بيشوف هل الـ Call Stack فاضي ولا لا ولو فاضي بياخد الـ Callbacks من الـ Queue ويحطها في الـ Call Stack علشان تتنفذ.


5)
الـ Thread Pool عبارة عن مجموعة من الـ Background Threads بيكون الـ Libuv هو اللي بيديرها.

6)
Blocking Code:
يعني الكود بيوقف الـ Main Thread ومبيخليش العمليات التانية تشتغل لحد ما العملية الحالية تخلص.

Non-Blocking Code:
يعني Node.js يبدأ العملية  لكن بدل ما يستنى لحد ما تخلص ويوقف  بيكمل يشغل عمليات تانية في نفس الوقت. 