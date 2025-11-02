<?php

/** @noinspection ALL */


$admin_email = 'hello@boto.agency';
//$admin_email = 'zimboroda1@gmail.com';
//$admin_email = '';
-$massage = '';
//$admin_email = 'urievoleg94@gmail.com';

function adopt($text)
{
	return '=?UTF-8?B?' . Base64_encode($text) . '?=';
}

function br2nl($input)
{
	return preg_replace('/<br\s?\/?>/ius', "\n", str_replace("\n", "", str_replace("\r", "", htmlspecialchars_decode($input))));
}

$headers = "MIME-Version: 1.0" . PHP_EOL .
	"Content-Type: text/html; charset=utf-8" . PHP_EOL .
	'From: ' . adopt("Boto.agency") . ' <' . $admin_email . '>' . PHP_EOL .
	'Reply-To: ' . $admin_email . '' . PHP_EOL;


if (isset($_POST)) {
	$name = $_POST['name'];
	$phone = str_replace(['(', ')', ' ', '-'], '', $_POST['phone']);
	$text = $_POST['text'];
	$filename = '';
	$industry = $_POST['industry'];
	$interest = $_POST['interest'];
	$development = $_POST['development'];
	$result = $_POST['result'];

	if (isset($_FILES)) {
		$filename = 'uploads/' . str_replace(' ', '', $_FILES['file']['name']);
		move_uploaded_file($_FILES['file']['tmp_name'], $filename);
		$filename = 'https://' . $_SERVER['HTTP_HOST'] . '/' . $filename;
	}

	if (isset($industry) and strpos($phone, "@") ===  false) {
		$massage =
			'Имя: ' . $name . '<br>' .
			'Номер телефона: ' . $phone . '<br>' .
			'Сообщение: ' . $text . '<br>' .
			'Файл:' . $filename . '<br>' .
			'Со страницы:'  . $_POST['url'] . '<br>' .
			'Оберіть свою індустрію:' . $industry . '<br>' .
			'Оберіть пропозицію, що вас цікавить:' . $interest . '<br>' .
			'Тип проєкту:' . $development . '<br>' .
			'Цікавить: швидкий результат чи довгострокова співпраця?:' . $result;
	} elseif (isset($industry)) {
		$massage =
			'Имя: ' . $name . '<br>' .
			'Email: ' . $phone . '<br>' .
			'Сообщение: ' . $text . '<br>' .
			'Файл:' . $filename . '<br>' .
			'Со страницы:'  . $_POST['url'] . '<br>' .
			'Оберіть свою індустрію:' . $industry . '<br>' .
			'Оберіть пропозицію, що вас цікавить:' . $interest . '<br>' .
			'Тип проєкту:' . $development . '<br>' .
			'Цікавить: швидкий результат чи довгострокова співпраця?:' . $result;
	} elseif (strpos($phone, "@") ===  false) {
		$massage =
			'Имя: ' . $name . '<br>' .
			'Номер телефона: ' . $phone . '<br>' .
			'Сообщение: ' . $text . '<br>' .
			'Файл:' . $filename . '<br>' .
			'Со страницы:'  . $_POST['url'];
	} else {
		$massage =
			'Имя: ' . $name . '<br>' .
			'Email: ' . $phone . '<br>' .
			'Сообщение: ' . $text . '<br>' .
			'Файл:' . $filename . '<br>' .
			'Со страницы:'  . $_POST['url'];
	}
} else {
	return 'Error';
}

$name = isset($name) ? $name : 'Аноним';


mail($admin_email,  adopt($form_subject), $massage, $headers);

/* Для начала нам необходимо инициализировать данные, необходимые для составления запроса. */
$data = array(
	'add' => array(
		0 => array(
			'source_name' => 'Amemorypro',
			'pipeline_id' => '156499',
			'created_at' => time(),
			'incoming_entities' => array(
				'leads' => array(
					0 => array(
						'name' => $name,
						'created_at' => time(),
					),
				),
				'contacts' => array(
					0 => array(
						'name' => $name,
						'custom_fields' => array(
							0 => array(
								'id' => '156591',
								'values' => array(
									0 => array(
										'value' => '238609',
										'enum' => 'PRIV',
									),
								),
							),
						),
					),
				),
			),
			'incoming_lead_info' => array(
				'form_id' => '1',
				'form_page' => 'boto.agency',
				'ip' => $_SERVER['REMOTE_ADDR'],
				'form_name' => 'Оставить заявку',
				'form_send_at' => time()
			),
		),
	),
);


if (isset($text)) {
	$data['add'][0]['incoming_entities']['leads'][0]['notes'][] = [
		'note_type' => '4',
		'element_type' => 'lead',
		'text' => $text
	];
}

if (strpos($phone, "@") ===  false) {
	$data['add'][0]['incoming_entities']['contacts'][0]['custom_fields'][] = [
		'id' => '156497',
		'values' => [
			[
				'value' => $phone,
				'enum' => 'MOB'
			]
		]
	];
} else {
	$data['add'][0]['incoming_entities']['contacts'][0]['custom_fields'][] = [
		'id' => '238497',
		'values' => [
			[
				'value' => $phone,
				'enum' => 'WORK'
			]
		]
	];
}



$data['add'][0]['incoming_entities']['leads'][0]['custom_fields'][] = [
	'id' => '683613',
	'values' => [
		[
			'value' => explode('?', $_POST['url'])[0]
		]
	]
];

$source = 1210525;
if (strpos($_POST['url'], 'facebook') !== false) {
	$source = 1210521;
}
if (strpos($_POST['url'], 'gclid') !== false) {
	$source = 1210519;
}

$data['add'][0]['incoming_entities']['leads'][0]['custom_fields'][] = [
	'id' => '683617',
	'values' => [
		[
			'value' => $source
		]
	]
];

$data['add'][0]['incoming_entities']['leads'][0]['custom_fields'][] = [
	'id' => '790573',
	'values' => [
		[
			'value' => $filename
		]
	]
];

$bref =
	'Оберіть свою індустрію:' . $industry . "\n" .
	'Оберіть пропозицію, що вас цікавить:' . $interest . "\n" .
	'Тип проєкту: ' . $development . "\n" .
	'Цікавить: швидкий результат чи довгострокова співпраця?: ' . $result;

$data['add'][0]['incoming_entities']['leads'][0]['custom_fields'][] = [
	'id' => '790575',
	'values' => [
		[
			'value' => $bref
		]
	]
];


$subdomain = 'amemory'; #Наш аккаунт - поддомен
$api_key = '6c09664515c9bd2fe321f96d1231b162007757ab';
$login = 'ivan4014763@gmail.com';

#Формируем ссылку для запроса
$link = 'https://' . $subdomain . '.amocrm.ru/api/v2/incoming_leads/form?api_key=' . $api_key . '&login=' . $login;
/* Нам необходимо инициировать запрос к серверу. Воспользуемся библиотекой cURL (поставляется в составе PHP). Подробнее о
работе с этой
библиотекой Вы можете прочитать в мануале. */
$curl = curl_init(); #Сохраняем дескриптор сеанса cURL
#Устанавливаем необходимые опции для сеанса cURL
curl_setopt($curl, CURLOPT_RETURNTRANSFER, true);
curl_setopt($curl, CURLOPT_USERAGENT, 'amoCRM-API-client/1.0');
curl_setopt($curl, CURLOPT_HTTPHEADER, ['Accept: application/json']);
curl_setopt($curl, CURLOPT_URL, $link);
curl_setopt($curl, CURLOPT_HEADER, false);
curl_setopt($curl, CURLOPT_POSTFIELDS, http_build_query($data));
curl_setopt($curl, CURLOPT_SSL_VERIFYPEER, 0);
curl_setopt($curl, CURLOPT_SSL_VERIFYHOST, 0);
$out = curl_exec($curl); #Инициируем запрос к API и сохраняем ответ в переменную
$code = curl_getinfo($curl, CURLINFO_HTTP_CODE);
curl_close($curl);
/* Теперь мы можем обработать ответ, полученный от сервера. Это пример. Вы можете обработать данные своим способом. */
$code = (int)$code;
$errors = array(
	301 => 'Moved permanently',
	400 => 'Bad request',
	401 => 'Unauthorized',
	403 => 'Forbidden',
	404 => 'Not found',
	500 => 'Internal server error',
	502 => 'Bad gateway',
	503 => 'Service unavailable',
);
try {
	#Если код ответа не равен 200, 201 или 204 - возвращаем сообщение об ошибке
	if (!in_array($code, [200, 201, 204])) {
		throw new Exception(isset($errors[$code]) ? $errors[$code] : 'Undescribed error', $code);
	}
} catch (Exception $E) {
	die('Ошибка: ' . $E->getMessage() . PHP_EOL . 'Код ошибки: ' . $E->getCode());
}
/*
Данные получаем в формате JSON, поэтому, для получения читаемых данных,
нам придётся перевести ответ в формат, понятный PHP
 */
$Response = json_decode($out, true);
$lead_link = $Response['leads'][0];
$lead_link = 'https://amemory.amocrm.ru/leads/detail/' . $lead_link;

$t_message  = "Новый <b>botoLead</b>🎉<br><br>";
$t_message .= "Имя: <b>" . $name . "</b><br>";

if (strpos($phone, "@") ===  false) {
	$t_message .= "Телефон: <b>" . $phone . "</b><br>";
} else {
	$t_message .= "Email: <b>" . $phone . "</b><br>";
}

if (isset($text) && $text) {
	$t_message .= "Сообщение: <b>" . $text . "</b><br>";
}
if (isset($filename)) {
	$t_message .= "Файл: " . $filename;
}
if (isset($_POST['url'])) {
	$t_message .= "<br>Со страницы: <b>" . $_POST['url'] . '</b><br>';
}
if (isset($industry)) {
	$t_message .= "<br>Оберіть свою індустрію:<b>" . $industry . '</b><br>';
}
if (isset($interest)) {
	$t_message .= "<br>Оберіть пропозицію,що вас цікавить:<b>" .  $interest . '</b><br>';
}
if (isset($development)) {
	$t_message .= "<br>Тип проєкту:<b>" . $development . '</b><br>';
}
if (isset($result)) {
	$t_message .= "<br>Цікавить: швидкий результат чи довгострокова співпраця?: <b>" . $result . '</b><br>';
}


$utm_cookies = ['utm_campaign', 'utm_content', 'utm_medium', 'utm_source', 'utm_term'];
$utm = [];
foreach ($utm_cookies as $utm_cookie) {
	if (isset($_COOKIE[$utm_cookie])) {
		$utm[] = $utm_cookie . ': ' . $_COOKIE[$utm_cookie];
	}
}
if ($utm) {
	$utm = implode("<br>", $utm);
	$t_message .= "<br>" . $utm;
}

$reply_markup = json_encode(['inline_keyboard' => [[['text' => '✍️ Открыть в AmoCRM', 'url' => $lead_link]]]], true);
$request = 'https://api.telegram.org/bot888653877:AAFvxCbAbsEJ56anb2Rd-RrkTh_oRCsIGNg/sendMessage?chat_id=-1001317618161&parse_mode=HTML&reply_markup=' . $reply_markup . '&text=' . urlencode(br2nl($t_message));
file_get_contents($request);

exit;
