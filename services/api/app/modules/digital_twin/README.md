# Digital Twin Backend Architecture

The Digital Twin has its own backend module boundary because it is a core platform pillar.

This folder is a placeholder only. It contains no routes, no services, no repositories, and no business logic yet.

Future responsibilities:

- Own Digital Twin state interpretation.
- Compute room, bed, floor, equipment, ambulance, and alert status.
- Produce risk and recommendation outputs for frontend rendering.
- Publish Digital Twin events to the Event Bus.
- Provide contracts consumed through `@hospitalos/sdk`.

