import catalog from "@/content/blog-catalog.json";
import { getLocalPlan, preview } from "./content";
import { macDiskImage } from "@/content/articles/stories/A063";
import { windowsInstaller } from "@/content/articles/stories/A078";
import { linuxPackages } from "@/content/articles/stories/A098";
import { macAccess } from "@/content/articles/stories/A058";
import { windowsAccess } from "@/content/articles/stories/A080";
import { linuxSession } from "@/content/articles/stories/A100";
import { docsVoice } from "@/content/articles/stories/A019";
import { slackText } from "@/content/articles/stories/A015";
import { freePlans } from "@/content/articles/stories/A037";
import { crossPlatform } from "@/content/articles/stories/A038";
import { firstLine } from "@/content/articles/stories/A001";
import { holdToDictate } from "@/content/articles/stories/A003";
import { macDictation } from "@/content/articles/stories/A004";
import { windowsDictation } from "@/content/articles/stories/A006";
import { linuxOptions } from "@/content/articles/stories/A008";
import { ubuntuDictation } from "@/content/articles/stories/A009";
import { gmailReply } from "@/content/articles/stories/A013";
import { spokenPrompts } from "@/content/articles/stories/A024";
import { flowAlternatives } from "@/content/articles/stories/A034";
import { microphoneCheck } from "@/content/articles/stories/A043";
import { codingLoop } from "@/content/articles/stories/A027";
import { email } from "@/content/articles/stories/A028";
import { firstDraft } from "@/content/articles/stories/A029";
import { bugReport } from "@/content/articles/stories/A032";
import { voiceMessage } from "@/content/articles/stories/A056";
import { recovery } from "@/content/articles/stories/A139";
import { numbers } from "@/content/articles/stories/A160";
import { segment } from "@/content/articles/stories/A168";
import { speech } from "@/content/articles/stories/A176";
import { handover } from "@/content/articles/stories/A197";
import { dialogue } from "@/content/articles/stories/A203";
import { refactor } from "@/content/articles/stories/A227";
import { notes } from "@/content/articles/stories/A262";
import { keyboard } from "@/content/articles/stories/A317";
import { desktop } from "@/content/articles/stories/A354";
import { editingTime } from "@/content/articles/stories/A360";
import { timingTest } from "@/content/articles/stories/A361";
import { shortcut } from "@/content/articles/stories/A363";
import { latency } from "@/content/articles/stories/A420";
import { office } from "@/content/articles/stories/A421";

import { story002 } from "@/content/articles/stories/A002";
import { story039 } from "@/content/articles/stories/A039";
import { story040 } from "@/content/articles/stories/A040";
import { story035 } from "@/content/articles/stories/A035";
import { story036 } from "@/content/articles/stories/A036";
import { story366 } from "@/content/articles/stories/A366";
import { story364 } from "@/content/articles/stories/A364";
import { story316 } from "@/content/articles/stories/A316";
import { story005 } from "@/content/articles/stories/A005";
import { story007 } from "@/content/articles/stories/A007";
import { story010 } from "@/content/articles/stories/A010";
import { story011 } from "@/content/articles/stories/A011";
import { story012 } from "@/content/articles/stories/A012";
import { story099 } from "@/content/articles/stories/A099";
import { story062 } from "@/content/articles/stories/A062";
import { story110 } from "@/content/articles/stories/A110";
import { story088 } from "@/content/articles/stories/A088";
import { story041 } from "@/content/articles/stories/A041";
import { story042 } from "@/content/articles/stories/A042";
import { story045 } from "@/content/articles/stories/A045";
import { story014 } from "@/content/articles/stories/A014";
import { story022 } from "@/content/articles/stories/A022";
import { story020 } from "@/content/articles/stories/A020";
import { story021 } from "@/content/articles/stories/A021";
import { story023 } from "@/content/articles/stories/A023";
import { story030 } from "@/content/articles/stories/A030";
import { story016 } from "@/content/articles/stories/A016";
import { story017 } from "@/content/articles/stories/A017";
import { story018 } from "@/content/articles/stories/A018";
import { story313 } from "@/content/articles/stories/A313";
import { story059 } from "@/content/articles/stories/A059";
import { story079 } from "@/content/articles/stories/A079";
import { story101 } from "@/content/articles/stories/A101";
import { story091 } from "@/content/articles/stories/A091";
import { story065 } from "@/content/articles/stories/A065";
import { story140 } from "@/content/articles/stories/A140";
import { story146 } from "@/content/articles/stories/A146";
import { story138 } from "@/content/articles/stories/A138";
import { story152 } from "@/content/articles/stories/A152";
import { story155 } from "@/content/articles/stories/A155";

import { story025 } from "@/content/articles/stories/A025";
import { story026 } from "@/content/articles/stories/A026";
import { story256 } from "@/content/articles/stories/A256";
import { story239 } from "@/content/articles/stories/A239";
import { story255 } from "@/content/articles/stories/A255";
import { story254 } from "@/content/articles/stories/A254";
import { story243 } from "@/content/articles/stories/A243";
import { story257 } from "@/content/articles/stories/A257";
import { story249 } from "@/content/articles/stories/A249";
import { story245 } from "@/content/articles/stories/A245";
import { story218 } from "@/content/articles/stories/A218";
import { story219 } from "@/content/articles/stories/A219";
import { story220 } from "@/content/articles/stories/A220";
import { story226 } from "@/content/articles/stories/A226";
import { story228 } from "@/content/articles/stories/A228";
import { story229 } from "@/content/articles/stories/A229";
import { story224 } from "@/content/articles/stories/A224";
import { story033 } from "@/content/articles/stories/A033";
import { story213 } from "@/content/articles/stories/A213";
import { story177 } from "@/content/articles/stories/A177";
import { story131 } from "@/content/articles/stories/A131";
import { story118 } from "@/content/articles/stories/A118";
import { story119 } from "@/content/articles/stories/A119";
import { story120 } from "@/content/articles/stories/A120";
import { story121 } from "@/content/articles/stories/A121";
import { story122 } from "@/content/articles/stories/A122";
import { story126 } from "@/content/articles/stories/A126";
import { story125 } from "@/content/articles/stories/A125";
import { story124 } from "@/content/articles/stories/A124";
import { story123 } from "@/content/articles/stories/A123";
import { story081 } from "@/content/articles/stories/A081";
import { story044 } from "@/content/articles/stories/A044";
import { story142 } from "@/content/articles/stories/A142";
import { story148 } from "@/content/articles/stories/A148";
import { story149 } from "@/content/articles/stories/A149";
import { story141 } from "@/content/articles/stories/A141";
import { story151 } from "@/content/articles/stories/A151";
import { story145 } from "@/content/articles/stories/A145";
import { story144 } from "@/content/articles/stories/A144";
import { story157 } from "@/content/articles/stories/A157";

import { story167 } from "@/content/articles/stories/A167";
import { story158 } from "@/content/articles/stories/A158";
import { story159 } from "@/content/articles/stories/A159";
import { story164 } from "@/content/articles/stories/A164";
import { story166 } from "@/content/articles/stories/A166";
import { story171 } from "@/content/articles/stories/A171";
import { story172 } from "@/content/articles/stories/A172";
import { story174 } from "@/content/articles/stories/A174";
import { story175 } from "@/content/articles/stories/A175";
import { story161 } from "@/content/articles/stories/A161";
import { story162 } from "@/content/articles/stories/A162";
import { story163 } from "@/content/articles/stories/A163";
import { story165 } from "@/content/articles/stories/A165";
import { story169 } from "@/content/articles/stories/A169";
import { story170 } from "@/content/articles/stories/A170";
import { story173 } from "@/content/articles/stories/A173";
import { story399 } from "@/content/articles/stories/A399";
import { story398 } from "@/content/articles/stories/A398";
import { story416 } from "@/content/articles/stories/A416";
import { story368 } from "@/content/articles/stories/A368";
import { story369 } from "@/content/articles/stories/A369";
import { story370 } from "@/content/articles/stories/A370";
import { story371 } from "@/content/articles/stories/A371";
import { story372 } from "@/content/articles/stories/A372";
import { story365 } from "@/content/articles/stories/A365";
import { story358 } from "@/content/articles/stories/A358";
import { story359 } from "@/content/articles/stories/A359";
import { story374 } from "@/content/articles/stories/A374";
import { story362 } from "@/content/articles/stories/A362";
import { story046 } from "@/content/articles/stories/A046";
import { story047 } from "@/content/articles/stories/A047";
import { story048 } from "@/content/articles/stories/A048";
import { story373 } from "@/content/articles/stories/A373";
import { story378 } from "@/content/articles/stories/A378";
import { story375 } from "@/content/articles/stories/A375";
import { story049 } from "@/content/articles/stories/A049";
import { story353 } from "@/content/articles/stories/A353";
import { story338 } from "@/content/articles/stories/A338";
import { story339 } from "@/content/articles/stories/A339";
import { story340 } from "@/content/articles/stories/A340";

import { story192 } from "@/content/articles/stories/A192";
import { story377 } from "@/content/articles/stories/A377";
import { story414 } from "@/content/articles/stories/A414";
import { story238 } from "@/content/articles/stories/A238";
import { story325 } from "@/content/articles/stories/A325";
import { story073 } from "@/content/articles/stories/A073";
import { story095 } from "@/content/articles/stories/A095";
import { story207 } from "@/content/articles/stories/A207";
import { story094 } from "@/content/articles/stories/A094";
import { story202 } from "@/content/articles/stories/A202";
import { story357 } from "@/content/articles/stories/A357";
import { story077 } from "@/content/articles/stories/A077";
import { story310 } from "@/content/articles/stories/A310";
import { story054 } from "@/content/articles/stories/A054";
import { story376 } from "@/content/articles/stories/A376";
import { story400 } from "@/content/articles/stories/A400";
import { story240 } from "@/content/articles/stories/A240";
import { story307 } from "@/content/articles/stories/A307";
import { story306 } from "@/content/articles/stories/A306";
import { story367 } from "@/content/articles/stories/A367";
import { story112 } from "@/content/articles/stories/A112";
import { story031 } from "@/content/articles/stories/A031";
import { story412 } from "@/content/articles/stories/A412";
import { story137 } from "@/content/articles/stories/A137";
import { story333 } from "@/content/articles/stories/A333";
import { story083 } from "@/content/articles/stories/A083";
import { story351 } from "@/content/articles/stories/A351";
import { story066 } from "@/content/articles/stories/A066";
import { story305 } from "@/content/articles/stories/A305";
import { story308 } from "@/content/articles/stories/A308";
import { story311 } from "@/content/articles/stories/A311";
import { story242 } from "@/content/articles/stories/A242";
import { story403 } from "@/content/articles/stories/A403";
import { story237 } from "@/content/articles/stories/A237";
import { story392 } from "@/content/articles/stories/A392";
import { story102 } from "@/content/articles/stories/A102";
import { story089 } from "@/content/articles/stories/A089";
import { story404 } from "@/content/articles/stories/A404";
import { story053 } from "@/content/articles/stories/A053";
import { story312 } from "@/content/articles/stories/A312";

import { story281 } from "@/content/articles/stories/A281";
import { story069 } from "@/content/articles/stories/A069";
import { story393 } from "@/content/articles/stories/A393";
import { story156 } from "@/content/articles/stories/A156";
import { story321 } from "@/content/articles/stories/A321";
import { story355 } from "@/content/articles/stories/A355";
import { story390 } from "@/content/articles/stories/A390";
import { story286 } from "@/content/articles/stories/A286";
import { story050 } from "@/content/articles/stories/A050";
import { story280 } from "@/content/articles/stories/A280";
import { story282 } from "@/content/articles/stories/A282";
import { story147 } from "@/content/articles/stories/A147";
import { story085 } from "@/content/articles/stories/A085";
import { story186 } from "@/content/articles/stories/A186";
import { story407 } from "@/content/articles/stories/A407";
import { story319 } from "@/content/articles/stories/A319";
import { story107 } from "@/content/articles/stories/A107";
import { story150 } from "@/content/articles/stories/A150";
import { story279 } from "@/content/articles/stories/A279";
import { story052 } from "@/content/articles/stories/A052";
import { story284 } from "@/content/articles/stories/A284";
import { story264 } from "@/content/articles/stories/A264";
import { story342 } from "@/content/articles/stories/A342";
import { story344 } from "@/content/articles/stories/A344";
import { story253 } from "@/content/articles/stories/A253";
import { story060 } from "@/content/articles/stories/A060";
import { story061 } from "@/content/articles/stories/A061";
import { story075 } from "@/content/articles/stories/A075";
import { story097 } from "@/content/articles/stories/A097";
import { story103 } from "@/content/articles/stories/A103";
import { story104 } from "@/content/articles/stories/A104";
import { story111 } from "@/content/articles/stories/A111";
import { story086 } from "@/content/articles/stories/A086";
import { story087 } from "@/content/articles/stories/A087";
import { story071 } from "@/content/articles/stories/A071";
import { story178 } from "@/content/articles/stories/A178";
import { story179 } from "@/content/articles/stories/A179";
import { story180 } from "@/content/articles/stories/A180";
import { story182 } from "@/content/articles/stories/A182";
import { story183 } from "@/content/articles/stories/A183";

import { story184 } from "@/content/articles/stories/A184";
import { story185 } from "@/content/articles/stories/A185";
import { story187 } from "@/content/articles/stories/A187";
import { story190 } from "@/content/articles/stories/A190";
import { story191 } from "@/content/articles/stories/A191";
import { story193 } from "@/content/articles/stories/A193";
import { story194 } from "@/content/articles/stories/A194";
import { story195 } from "@/content/articles/stories/A195";
import { story196 } from "@/content/articles/stories/A196";
import { story181 } from "@/content/articles/stories/A181";
import { story188 } from "@/content/articles/stories/A188";
import { story189 } from "@/content/articles/stories/A189";
import { story298 } from "@/content/articles/stories/A298";
import { story299 } from "@/content/articles/stories/A299";
import { story300 } from "@/content/articles/stories/A300";
import { story301 } from "@/content/articles/stories/A301";
import { story302 } from "@/content/articles/stories/A302";
import { story303 } from "@/content/articles/stories/A303";
import { story304 } from "@/content/articles/stories/A304";
import { story309 } from "@/content/articles/stories/A309";
import { story314 } from "@/content/articles/stories/A314";
import { story315 } from "@/content/articles/stories/A315";
import { story076 } from "@/content/articles/stories/A076";
import { story235 } from "@/content/articles/stories/A235";
import { story413 } from "@/content/articles/stories/A413";
import { story221 } from "@/content/articles/stories/A221";
import { story222 } from "@/content/articles/stories/A222";
import { story223 } from "@/content/articles/stories/A223";
import { story225 } from "@/content/articles/stories/A225";
import { story230 } from "@/content/articles/stories/A230";
import { story231 } from "@/content/articles/stories/A231";
import { story232 } from "@/content/articles/stories/A232";
import { story233 } from "@/content/articles/stories/A233";
import { story234 } from "@/content/articles/stories/A234";
import { story241 } from "@/content/articles/stories/A241";
import { story244 } from "@/content/articles/stories/A244";
import { story246 } from "@/content/articles/stories/A246";
import { story247 } from "@/content/articles/stories/A247";
import { story248 } from "@/content/articles/stories/A248";
import { story252 } from "@/content/articles/stories/A252";

import { story250 } from "@/content/articles/stories/A250";
import { story401 } from "@/content/articles/stories/A401";
import { story402 } from "@/content/articles/stories/A402";
import { story318 } from "@/content/articles/stories/A318";
import { story320 } from "@/content/articles/stories/A320";
import { story327 } from "@/content/articles/stories/A327";
import { story328 } from "@/content/articles/stories/A328";
import { story329 } from "@/content/articles/stories/A329";
import { story330 } from "@/content/articles/stories/A330";
import { story322 } from "@/content/articles/stories/A322";
import { story323 } from "@/content/articles/stories/A323";
import { story324 } from "@/content/articles/stories/A324";
import { story335 } from "@/content/articles/stories/A335";
import { story384 } from "@/content/articles/stories/A384";
import { story385 } from "@/content/articles/stories/A385";
import { story382 } from "@/content/articles/stories/A382";
import { story381 } from "@/content/articles/stories/A381";
import { story379 } from "@/content/articles/stories/A379";
import { story380 } from "@/content/articles/stories/A380";
import { story386 } from "@/content/articles/stories/A386";
import { story395 } from "@/content/articles/stories/A395";
import { story397 } from "@/content/articles/stories/A397";
import { story387 } from "@/content/articles/stories/A387";
import { story388 } from "@/content/articles/stories/A388";
import { story389 } from "@/content/articles/stories/A389";
import { story391 } from "@/content/articles/stories/A391";
import { story394 } from "@/content/articles/stories/A394";
import { story396 } from "@/content/articles/stories/A396";
import { story326 } from "@/content/articles/stories/A326";
import { story057 } from "@/content/articles/stories/A057";
import { story198 } from "@/content/articles/stories/A198";
import { story199 } from "@/content/articles/stories/A199";
import { story200 } from "@/content/articles/stories/A200";
import { story201 } from "@/content/articles/stories/A201";
import { story208 } from "@/content/articles/stories/A208";
import { story209 } from "@/content/articles/stories/A209";
import { story212 } from "@/content/articles/stories/A212";
import { story204 } from "@/content/articles/stories/A204";
import { story205 } from "@/content/articles/stories/A205";
import { story206 } from "@/content/articles/stories/A206";
import { story214 } from "@/content/articles/stories/A214";
import { story215 } from "@/content/articles/stories/A215";
import { story216 } from "@/content/articles/stories/A216";
import { story217 } from "@/content/articles/stories/A217";
import { story236 } from "@/content/articles/stories/A236";
import { story415 } from "@/content/articles/stories/A415";
import { story331 } from "@/content/articles/stories/A331";
import { story332 } from "@/content/articles/stories/A332";
import { story337 } from "@/content/articles/stories/A337";
import { story408 } from "@/content/articles/stories/A408";
import { story409 } from "@/content/articles/stories/A409";
import { story405 } from "@/content/articles/stories/A405";
import { story406 } from "@/content/articles/stories/A406";
import { story410 } from "@/content/articles/stories/A410";
import { story210 } from "@/content/articles/stories/A210";
import { story211 } from "@/content/articles/stories/A211";
import { story411 } from "@/content/articles/stories/A411";
import { story251 } from "@/content/articles/stories/A251";
import { story055 } from "@/content/articles/stories/A055";
import { story259 } from "@/content/articles/stories/A259";
import { story260 } from "@/content/articles/stories/A260";
import { story287 } from "@/content/articles/stories/A287";
import { story263 } from "@/content/articles/stories/A263";
import { story293 } from "@/content/articles/stories/A293";
import { story292 } from "@/content/articles/stories/A292";
import { story283 } from "@/content/articles/stories/A283";
import { story051 } from "@/content/articles/stories/A051";
import { story269 } from "@/content/articles/stories/A269";
import { story288 } from "@/content/articles/stories/A288";
import { story267 } from "@/content/articles/stories/A267";
import { story285 } from "@/content/articles/stories/A285";
import { story341 } from "@/content/articles/stories/A341";
import { story346 } from "@/content/articles/stories/A346";
import { story347 } from "@/content/articles/stories/A347";
import { story352 } from "@/content/articles/stories/A352";
import { story345 } from "@/content/articles/stories/A345";
import { story070 } from "@/content/articles/stories/A070";
import { story090 } from "@/content/articles/stories/A090";
import { story349 } from "@/content/articles/stories/A349";
import { story348 } from "@/content/articles/stories/A348";
import { story356 } from "@/content/articles/stories/A356";
import { story067 } from "@/content/articles/stories/A067";
import { story064 } from "@/content/articles/stories/A064";
import { story072 } from "@/content/articles/stories/A072";
import { story074 } from "@/content/articles/stories/A074";
import { story082 } from "@/content/articles/stories/A082";
import { story093 } from "@/content/articles/stories/A093";
import { story096 } from "@/content/articles/stories/A096";
import { story084 } from "@/content/articles/stories/A084";
import { story092 } from "@/content/articles/stories/A092";
import { story105 } from "@/content/articles/stories/A105";
import { story106 } from "@/content/articles/stories/A106";
import { story108 } from "@/content/articles/stories/A108";
import { story109 } from "@/content/articles/stories/A109";
import { story113 } from "@/content/articles/stories/A113";
import { story114 } from "@/content/articles/stories/A114";
import { story115 } from "@/content/articles/stories/A115";
import { story116 } from "@/content/articles/stories/A116";
import { story117 } from "@/content/articles/stories/A117";
import { story153 } from "@/content/articles/stories/A153";
import { story134 } from "@/content/articles/stories/A134";
import { story132 } from "@/content/articles/stories/A132";
import { story129 } from "@/content/articles/stories/A129";
import { story130 } from "@/content/articles/stories/A130";
import { story133 } from "@/content/articles/stories/A133";
import { story127 } from "@/content/articles/stories/A127";
import { story128 } from "@/content/articles/stories/A128";
import { story135 } from "@/content/articles/stories/A135";
import { story136 } from "@/content/articles/stories/A136";
import { story143 } from "@/content/articles/stories/A143";
import { story154 } from "@/content/articles/stories/A154";
import { story343 } from "@/content/articles/stories/A343";
import { story350 } from "@/content/articles/stories/A350";
import { story068 } from "@/content/articles/stories/A068";
import { story334 } from "@/content/articles/stories/A334";
import { story336 } from "@/content/articles/stories/A336";
import { story383 } from "@/content/articles/stories/A383";
import { story273 } from "@/content/articles/stories/A273";
import { story276 } from "@/content/articles/stories/A276";
import { story272 } from "@/content/articles/stories/A272";
import { story417 } from "@/content/articles/stories/A417";
import { story418 } from "@/content/articles/stories/A418";
import { story419 } from "@/content/articles/stories/A419";
import { story297 } from "@/content/articles/stories/A297";
import { story258 } from "@/content/articles/stories/A258";
import { story266 } from "@/content/articles/stories/A266";
import { story261 } from "@/content/articles/stories/A261";
import { story271 } from "@/content/articles/stories/A271";
import { story277 } from "@/content/articles/stories/A277";
import { story275 } from "@/content/articles/stories/A275";
import { story268 } from "@/content/articles/stories/A268";
import { story265 } from "@/content/articles/stories/A265";
import { story270 } from "@/content/articles/stories/A270";
import { story278 } from "@/content/articles/stories/A278";
import { story291 } from "@/content/articles/stories/A291";
import { story289 } from "@/content/articles/stories/A289";
import { story290 } from "@/content/articles/stories/A290";
import { story296 } from "@/content/articles/stories/A296";
import { story295 } from "@/content/articles/stories/A295";
import { story274 } from "@/content/articles/stories/A274";
import { story294 } from "@/content/articles/stories/A294";
import { story424 } from "@/content/articles/stories/A424";
import { story422 } from "@/content/articles/stories/A422";
import { story423 } from "@/content/articles/stories/A423";
import { story425 } from "@/content/articles/stories/A425";
import { story426 } from "@/content/articles/stories/A426";
import { story427 } from "@/content/articles/stories/A427";

export const secondBatch = [bugReport, editingTime, voiceMessage, numbers, codingLoop, keyboard, handover, dialogue, timingTest, segment];
const platformGuides = [macDictation, windowsDictation, linuxOptions];
const nextBatch = [
  ubuntuDictation, gmailReply, flowAlternatives, microphoneCheck, firstLine, holdToDictate, spokenPrompts,
];
const nextTen = [
  macDiskImage, windowsInstaller, linuxPackages, macAccess, windowsAccess,
  linuxSession, docsVoice, slackText, freePlans, crossPlatform,
];
const releaseTwo = [
  story002, story039, story040, story035, story036,
  story366, story364, story316, story005, story007,
  story010, story011, story012, story099, story062,
  story110, story088, story041, story042, story045,
  story014, story022, story020, story021, story023,
  story030, story016, story017, story018, story313,
  story059, story079, story101, story091, story065,
  story140, story146, story138, story152, story155,
];
const releaseThree = [
  story025, story026, story256, story239, story255,
  story254, story243, story257, story249, story245,
  story218, story219, story220, story226, story228,
  story229, story224, story033, story213, story177,
  story131, story118, story119, story120, story121,
  story122, story126, story125, story124, story123,
  story081, story044, story142, story148, story149,
  story141, story151, story145, story144, story157,
];
const releaseFour = [
  story167, story158, story159, story164, story166,
  story171, story172, story174, story175, story161,
  story162, story163, story165, story169, story170,
  story173, story399, story398, story416, story368,
  story369, story370, story371, story372, story365,
  story358, story359, story374, story362, story046,
  story047, story048, story373, story378, story375,
  story049, story353, story338, story339, story340,
];
const releaseFive = [
  story192, story377, story414, story238, story325,
  story073, story095, story207, story094, story202,
  story357, story077, story310, story054, story376,
  story400, story240, story307, story306, story367,
  story112, story031, story412, story137, story333,
  story083, story351, story066, story305, story308,
  story311, story242, story403, story237, story392,
  story102, story089, story404, story053, story312,
];
const releaseSix = [
  story281, story069, story393, story156, story321,
  story355, story390, story286, story050, story280,
  story282, story147, story085, story186, story407,
  story319, story107, story150, story279, story052,
  story284, story264, story342, story344, story253,
  story060, story061, story075, story097, story103,
  story104, story111, story086, story087, story071,
  story178, story179, story180, story182, story183,
];
const releaseSeven = [
  story184, story185, story187, story190, story191,
  story193, story194, story195, story196, story181,
  story188, story189, story298, story299, story300,
  story301, story302, story303, story304, story309,
  story314, story315, story076, story235, story413,
  story221, story222, story223, story225, story230,
  story231, story232, story233, story234, story241,
  story244, story246, story247, story248, story252,
];
const releaseEight = [
  story250, story401, story402, story318, story320,
  story327, story328, story329, story330, story322,
  story323, story324, story335, story384, story385,
  story382, story381, story379, story380, story386,
  story395, story397, story387, story388, story389,
  story391, story394, story396, story326, story057,
  story198, story199, story200, story201, story208,
  story209, story212, story204, story205, story206,
];
const releaseNine = [
  story214, story215, story216, story217, story236,
  story415, story331, story332, story337, story408,
  story409, story405, story406, story410, story210,
  story211, story411, story251, story055, story259,
  story260, story287, story263, story293, story292,
  story283, story051, story269, story288, story267,
  story285, story341, story346, story347, story352,
  story345, story070, story090, story349, story348,
];
const releaseTen = [
  story356, story067, story064, story072, story074,
  story082, story093, story096, story084, story092,
  story105, story106, story108, story109, story113,
  story114, story115, story116, story117, story153,
  story134, story132, story129, story130, story133,
  story127, story128, story135, story136, story143,
  story154, story343, story350, story068, story334,
  story336, story383, story273, story276, story272,
];
const releaseEleven = [
  story417, story418, story419, story297, story258,
  story266, story261, story271, story277, story275,
  story268, story265, story270, story278, story291,
  story289, story290, story296, story295, story274,
  story294,
];
const promotionQueue = [
  story424, story422, story423, story425, story426, story427,
];
const sources = [
  latency, email, firstDraft, ...platformGuides,
  ...secondBatch, recovery, office, shortcut, desktop, speech, notes, refactor, ...nextBatch, ...nextTen,
  ...releaseTwo, ...releaseThree, ...releaseFour, ...releaseFive, ...releaseSix, ...releaseSeven,
  ...releaseEight, ...releaseNine, ...releaseTen, ...releaseEleven, ...promotionQueue,
];
const planById = new Map((getLocalPlan() ?? catalog).map(row => [row.id, row]));
export const showBlogLink = preview || sources.some(item => item.status === "published");

export function getStories(root = "/blog") {
  return sources.filter(item => preview || item.status === "published").map((draft) => {
    const row = planById.get(draft.id);
    if (!row || (row.edition !== "balanced" && row.edition !== "editorial")) {
      throw new Error("Missing article layout for " + draft.id);
    }
    const { edition, slug, title } = row;
    // Keep the catalog artwork even when a story opens with a scene.
    const openingFigure = draft.coverPlacement === "afterFirstChapter" ? null : draft.cover;
    const chapters = draft.chapters.map((chapter, i) => i === 0 && !openingFigure
      ? { ...chapter, body: [...chapter.body, { figure: draft.cover }] }
      : chapter);
    const types = [...(openingFigure ? [openingFigure.type] : []), ...chapters.flatMap(chapter =>
      chapter.body.flatMap(block => typeof block !== "string" && "figure" in block ? [block.figure.type] : []))];
    if (types.join() !== row.figures.join()) {
      throw new Error("Check article figures against the plan for " + draft.id);
    }
    const words = [draft.lead, draft.summary, ...draft.chapters.flatMap(c =>
      c.body.map(b => typeof b === "string" ? b : "quote" in b ? b.quote : "template" in b ? b.template
        : "intro" in b ? b.intro + " " + b.label + (b.outro ?? ".") : ""))]
      .join(" ").trim().split(/\s+/).length;

    const publishedAt = draft.status === "published" ? draft.publishedAt : undefined;
    const updatedAt = draft.status === "published" ? draft.updatedAt : undefined;
    if ([publishedAt, updatedAt].some(value => value !== undefined && !Number.isFinite(Date.parse(value))) ||
        (publishedAt && updatedAt && Date.parse(updatedAt) < Date.parse(publishedAt))) {
      throw new Error("Check publication dates for " + draft.id);
    }
    return {
      ...draft, chapters, openingFigure, publishedAt, updatedAt, edition, slug, title, types, href: root + "/" + slug,
      minutes: Math.ceil(words / 200),
    } as const;
  });
}

export type Story = ReturnType<typeof getStories>[number];
