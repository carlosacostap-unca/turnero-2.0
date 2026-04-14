# Priorización de Requerimientos Funcionales
## Aplicación Web de Turnero para Consultorio Jurídico

**Versión:** 1.0  
**Fecha:** 14 de abril de 2026

---

## 1. Objetivo

Este documento define el orden recomendado de implementación de los requerimientos funcionales de la aplicación web de turnero para un consultorio jurídico atendido por un único abogado.

El criterio de priorización utilizado busca construir primero el **flujo principal del negocio**, es decir:

1. que el abogado pueda acceder al sistema,
2. que pueda cargar su disponibilidad,
3. que los clientes puedan visualizar los turnos disponibles,
4. que los clientes puedan reservar un turno,
5. y que luego el abogado pueda administrar esas reservas.

---

## 2. Criterio de priorización

Los requerimientos se organizan en tres niveles:

- **Prioridad 1 – Base indispensable del sistema:** requisitos sin los cuales el sistema no puede operar como turnero.
- **Prioridad 2 – Operación real del abogado:** requisitos necesarios para administrar el sistema en el uso diario.
- **Prioridad 3 – Mejora de gestión:** requisitos complementarios que mejoran la administración, pero no bloquean el funcionamiento inicial.

---

## 3. Orden recomendado de implementación

### Prioridad 1 – Base indispensable del sistema

#### 1. RF-01. Autenticación del abogado
Debe implementarse al inicio porque permite el acceso seguro al panel de administración.

#### 2. RF-18. Protección del panel administrativo
Debe desarrollarse junto con el login para evitar accesos no autorizados a las funciones privadas del sistema.

#### 3. RF-03. Gestión de disponibilidad
Es el núcleo del sistema. Si el abogado no puede cargar sus horarios disponibles, no existe oferta de turnos.

#### 4. RF-12. Prevención de superposición
Conviene implementarlo junto con la carga de disponibilidad para evitar inconsistencias desde el comienzo.

#### 5. RF-11. Estados del turno
Es importante definir desde temprano los estados básicos del turno, por ejemplo:

- disponible
- reservado
- cancelado
- atendido
- bloqueado

#### 6. RF-06. Visualización pública de turnos disponibles
Una vez cargada la disponibilidad, los clientes deben poder verla sin autenticarse.

#### 7. RF-07. Reserva de turno por cliente
Representa el flujo principal desde la perspectiva del cliente.

#### 8. RF-13. Validación de datos del cliente
Debe implementarse junto con la reserva para asegurar calidad de datos y reducir errores.

#### 9. RF-08. Confirmación de reserva
Es el cierre natural del flujo de reserva y brinda retroalimentación clara al cliente.

---

### Prioridad 2 – Operación real del abogado

#### 10. RF-09. Consulta de turnos reservados por el abogado
Luego de habilitar las reservas, el abogado necesita poder verlas.

#### 11. RF-15. Panel principal del abogado
Organiza la navegación administrativa y centraliza las funcionalidades privadas.

#### 12. RF-14. Visualización de agenda por fecha
Facilita la consulta operativa diaria de la agenda.

#### 13. RF-16. Cancelación de turnos por el abogado
Permite gestionar cambios en la agenda y resolver situaciones reales de atención.

#### 14. RF-10. Administración de turnos
Incluye acciones adicionales como ver detalle, cambiar estado o marcar un turno como atendido.

#### 15. RF-17. Registro de fecha y hora de creación
Aporta trazabilidad, auditoría básica y mejor seguimiento de reservas.

---

### Prioridad 3 – Mejora de gestión

#### 16. RF-04. Modificación de disponibilidad
Es útil para ajustar horarios ya cargados, pero no es lo primero necesario para disponer de un MVP funcional.

#### 17. RF-05. Eliminación o bloqueo de disponibilidad
Complementa la gestión de agenda, pero puede implementarse después de contar con la creación de disponibilidad y la reserva funcionando correctamente.

#### 18. RF-02. Cierre de sesión del abogado
Es necesario, aunque técnicamente suele ser una funcionalidad sencilla y no bloquea la construcción del flujo principal.

---

## 4. Resumen por fases

### Fase 1 – MVP funcional
Implementar primero los requerimientos que permiten tener una versión mínima operativa del sistema.

1. RF-01. Autenticación del abogado  
2. RF-18. Protección del panel administrativo  
3. RF-03. Gestión de disponibilidad  
4. RF-12. Prevención de superposición  
5. RF-11. Estados del turno  
6. RF-06. Visualización pública de turnos disponibles  
7. RF-07. Reserva de turno por cliente  
8. RF-13. Validación de datos del cliente  
9. RF-08. Confirmación de reserva  

### Fase 2 – Gestión operativa
Agregar luego las funciones necesarias para el uso diario del abogado.

10. RF-09. Consulta de turnos reservados por el abogado  
11. RF-15. Panel principal del abogado  
12. RF-14. Visualización de agenda por fecha  
13. RF-16. Cancelación de turnos por el abogado  
14. RF-10. Administración de turnos  
15. RF-17. Registro de fecha y hora de creación  

### Fase 3 – Mejoras de administración
Finalmente, incorporar funcionalidades complementarias para una gestión más flexible.

16. RF-04. Modificación de disponibilidad  
17. RF-05. Eliminación o bloqueo de disponibilidad  
18. RF-02. Cierre de sesión del abogado  

---

## 5. Tabla resumen de priorización

| Orden | Requerimiento | Prioridad | Justificación breve |
|---|---|---|---|
| 1 | RF-01 Autenticación del abogado | Alta | Habilita el acceso seguro al sistema |
| 2 | RF-18 Protección del panel administrativo | Alta | Restringe funcionalidades privadas |
| 3 | RF-03 Gestión de disponibilidad | Alta | Permite definir la oferta de turnos |
| 4 | RF-12 Prevención de superposición | Alta | Evita inconsistencias en agenda |
| 5 | RF-11 Estados del turno | Alta | Define el ciclo de vida del turno |
| 6 | RF-06 Visualización pública de turnos disponibles | Alta | Hace visible la agenda a clientes |
| 7 | RF-07 Reserva de turno por cliente | Alta | Implementa el flujo principal de negocio |
| 8 | RF-13 Validación de datos del cliente | Alta | Asegura datos correctos al reservar |
| 9 | RF-08 Confirmación de reserva | Alta | Cierra correctamente el flujo del cliente |
| 10 | RF-09 Consulta de turnos reservados | Media | Permite al abogado revisar reservas |
| 11 | RF-15 Panel principal del abogado | Media | Organiza el acceso a funciones administrativas |
| 12 | RF-14 Visualización de agenda por fecha | Media | Facilita la operación diaria |
| 13 | RF-16 Cancelación de turnos | Media | Permite gestionar cambios reales |
| 14 | RF-10 Administración de turnos | Media | Agrega control sobre reservas |
| 15 | RF-17 Registro de fecha y hora de creación | Media | Aporta trazabilidad |
| 16 | RF-04 Modificación de disponibilidad | Baja | Ajuste posterior sobre horarios cargados |
| 17 | RF-05 Eliminación o bloqueo de disponibilidad | Baja | Complementa la gestión |
| 18 | RF-02 Cierre de sesión del abogado | Baja | Necesario, pero no bloqueante al inicio |

---

## 6. Recomendación de implementación técnica

Un camino de implementación recomendable sería el siguiente:

1. **Autenticación y seguridad básica**  
   Implementar login, protección de rutas y sesión del abogado.

2. **Modelo de disponibilidad y turnos**  
   Diseñar entidades, reglas de negocio y validaciones de superposición.

3. **Publicación de turnos disponibles**  
   Exponer la disponibilidad al cliente en una interfaz pública clara.

4. **Reserva de turnos**  
   Implementar formulario, validaciones y confirmación.

5. **Panel administrativo del abogado**  
   Incorporar consulta de reservas, agenda y acciones de gestión.

6. **Funciones complementarias**  
   Añadir edición, bloqueo y mejoras de administración.

---

## 7. Conclusión

La prioridad principal debe centrarse en construir primero un **MVP funcional**, es decir, una versión capaz de resolver el problema esencial del negocio: permitir que el abogado publique disponibilidad y que los clientes reserven turnos.

Una vez garantizado ese flujo principal, conviene avanzar sobre la administración operativa diaria y, finalmente, sobre funcionalidades complementarias de mejora.

Este orden permite:

- reducir riesgo de desarrollo,
- obtener valor temprano,
- validar rápidamente el sistema,
- y facilitar iteraciones posteriores.

---

## 8. Posible siguiente paso

A partir de esta priorización, el siguiente documento recomendable sería uno de los siguientes:

- **Backlog inicial del producto**
- **Historias de usuario priorizadas**
- **Plan de releases o sprints**
- **Modelo de casos de uso**
- **Modelo entidad-relación inicial**

