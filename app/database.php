<?php
declare(strict_types=1);

function connect(array $config, bool $selectDatabase = true): PDO
{
    if (!preg_match('/^[a-zA-Z0-9_]{1,64}$/D', $config['database'])) {
        throw new InvalidArgumentException('Nama basis data hanya boleh berisi huruf, angka, dan garis bawah.');
    }

    $dsn = sprintf('mysql:host=%s;port=%s;charset=utf8mb4', $config['host'], $config['port']);
    if ($selectDatabase) {
        $dsn .= ';dbname=' . $config['database'];
    }

    $db = new PDO($dsn, $config['user'], $config['password'], [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
        PDO::MYSQL_ATTR_MULTI_STATEMENTS => false,
        PDO::MYSQL_ATTR_FOUND_ROWS => true,
    ]);
    $db->exec('SET SESSION TRANSACTION ISOLATION LEVEL READ COMMITTED');
    return $db;
}

function query(PDO $db, string $sql, array $parameters = []): PDOStatement
{
    $stmt = $db->prepare($sql);
    $stmt->execute($parameters);
    return $stmt;
}

function one(PDO $db, string $sql, array $parameters = []): ?array
{
    $row = query($db, $sql, $parameters)->fetch();
    return $row === false ? null : $row;
}

function all(PDO $db, string $sql, array $parameters = []): array
{
    return query($db, $sql, $parameters)->fetchAll();
}

function countRows(PDO $db, string $sql, array $parameters = []): int
{
    return (int) query($db, $sql, $parameters)->fetchColumn();
}

function inTransaction(PDO $db, callable $operation): mixed
{
    for ($attempt = 1; ; $attempt++) {
        $db->beginTransaction();
        try {
            $result = $operation();
            $db->commit();
            return $result;
        } catch (Throwable $error) {
            if ($db->inTransaction()) {
                $db->rollBack();
            }
            $retryable = $error instanceof PDOException
                && in_array((int) ($error->errorInfo[1] ?? 0), [1205, 1213], true);
            if (!$retryable || $attempt >= 3) {
                throw $error;
            }
            usleep(random_int(12_000, 45_000) * $attempt);
        }
    }
}
