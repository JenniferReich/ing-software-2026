# Requisitos — Criterios de Aceptación (Gherkin)

## Historia 1 — Consulta de disponibilidad en tiempo real

```gherkin
Feature: Consulta de disponibilidad de libros

  Scenario: Libro disponible se muestra correctamente
    Given el estudiante busca un libro en el catálogo en línea
    And el libro no tiene préstamos activos
    When el estudiante consulta su disponibilidad
    Then el sistema muestra el libro como "Disponible"
    And muestra la sede donde se encuentra

  Scenario: Libro recién prestado se refleja sin retraso
    Given un libro fue prestado hace menos de 1 minuto en el mostrador
    When otro estudiante consulta la disponibilidad del mismo libro
    Then el sistema muestra el libro como "Prestado"
    And muestra la fecha estimada de devolución
```

## Historia 2 — Reserva en línea

```gherkin
Feature: Reserva de libros en línea

  Scenario: Reserva exitosa de un libro prestado
    Given el estudiante consulta un libro marcado como "Prestado"
    When el estudiante presiona "Reservar"
    Then el sistema agrega al estudiante a la cola de reserva
    And el estudiante recibe una confirmación con su posición en la cola

  Scenario: Intento de reserva duplicada por el mismo usuario
    Given el estudiante ya tiene una reserva activa para un libro
    When el estudiante intenta reservar el mismo libro de nuevo
    Then el sistema rechaza la nueva reserva
    And muestra el mensaje "Ya tienes una reserva activa para este libro"
```

## Historia 7 — Notificaciones automáticas de vencimiento

```gherkin
Feature: Notificaciones automáticas de préstamo

  Scenario: Notificación previa al vencimiento
    Given un préstamo activo vence en 2 días
    When se ejecuta el proceso diario de notificaciones
    Then el estudiante recibe un correo recordando la fecha de devolución

  Scenario: Notificaciones de retraso recurrentes
    Given un préstamo está vencido hace 3 días
    When se ejecuta el proceso diario de notificaciones
    Then el estudiante recibe un correo de aviso de retraso
    And el sistema programa el siguiente aviso para dentro de 3 días
```

## Historia 8 — Cálculo de multas considerando feriados

```gherkin
Feature: Cálculo de multas por retraso

  Scenario: Multa no cuenta días feriados
    Given un préstamo vence un viernes
    And el lunes siguiente es día feriado
    When el estudiante devuelve el libro el martes
    Then el sistema calcula la multa excluyendo el día feriado del conteo

  Scenario: Multa se congela durante vacaciones institucionales
    Given un préstamo vence durante el periodo de vacaciones de la universidad
    When se calcula la multa por retraso
    Then el sistema no genera cargos por los días dentro del periodo de vacaciones
```

## Historia 9 — Reporte de pérdida o daño de un libro

```gherkin
Feature: Reporte de pérdida o daño de libro

  Scenario: Reporte exitoso genera cobro y bloqueo
    Given el estudiante tiene un libro prestado
    When el estudiante reporta el libro como perdido desde la plataforma
    Then el sistema genera un cobro con el valor de reposición actualizado
    And bloquea nuevos préstamos para ese estudiante hasta que se registre el pago

  Scenario: Desbloqueo automático tras confirmación de pago
    Given el estudiante tiene su cuenta bloqueada por un libro reportado como perdido
    When Tesorería confirma el pago en el sistema integrado
    Then el sistema levanta el bloqueo de la cuenta del estudiante automáticamente