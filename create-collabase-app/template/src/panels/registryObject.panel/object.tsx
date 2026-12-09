import { Card, Stack, Text, definePanel } from "@getcollabase/app-sdk";

function ObjectPanel({ entity }: { entity: { kind: "REGISTRY_OBJECT"; id: string } }) {
    return (
        <Card>
            <Stack gap="sm">
                <Text>This panel sits at a registry object. The app receives its kind and id only.</Text>
                <Text tone="muted">{entity.id}</Text>
            </Stack>
        </Card>
    );
}

export const object = definePanel({ key: "object", location: "registryObject.panel", component: ObjectPanel });
