/**
 * Minimal annotation config for chart annotations (line, range, label)
 */
export type AnnotationType = "line" | "range" | "label";

export interface AnnotationConfig {
  type: AnnotationType;
  /** Position: for line/label this is x or value; for range this is [start, end] */
  position: number | string | [number | string, number | string];
  /** Optional label text */
  label?: string;
}
