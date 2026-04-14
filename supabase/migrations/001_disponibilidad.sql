-- RF-03: Gestión de disponibilidad
-- RF-11: Estados del turno (incluidos desde el inicio para no alterar el schema después)
-- RF-12: Prevención de superposición (enforced en la aplicación)
--
-- Ejecutar en: Supabase Dashboard → SQL Editor

CREATE TABLE IF NOT EXISTS disponibilidad (
  id          UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  fecha       DATE        NOT NULL,
  hora_inicio TIME        NOT NULL,
  hora_fin    TIME        NOT NULL,
  estado      TEXT        NOT NULL DEFAULT 'disponible'
                          CHECK (estado IN ('disponible', 'reservado', 'cancelado', 'atendido', 'bloqueado')),
  created_at  TIMESTAMPTZ DEFAULT NOW() NOT NULL,

  CONSTRAINT hora_valida CHECK (hora_fin > hora_inicio)
);

-- Índice para búsquedas por fecha (uso frecuente)
CREATE INDEX IF NOT EXISTS disponibilidad_fecha_idx ON disponibilidad (fecha);

-- Row Level Security
ALTER TABLE disponibilidad ENABLE ROW LEVEL SECURITY;

-- El abogado autenticado tiene acceso completo
CREATE POLICY "abogado_acceso_total" ON disponibilidad
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- El público solo puede leer los slots disponibles (para RF-06)
CREATE POLICY "publico_lee_disponibles" ON disponibilidad
  FOR SELECT
  TO anon
  USING (estado = 'disponible');
