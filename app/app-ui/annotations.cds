using userAddService as service from '../../srv/userAddService';

annotate service.locationProjection with @(
    UI.FieldGroup #GeneratedGroup: {
        $Type: 'UI.FieldGroupType',
        Data : [
            {
                $Type: 'UI.DataField',
                Label: 'ID',
                Value: ID,
            },
            {
                $Type: 'UI.DataField',
                Label: 'ObjectID',
                Value: ObjectID,
            },
            {
                $Type: 'UI.DataField',
                Label: 'Name',
                Value: Name,
            }
        ],
    },
    UI.Facets                    : [{
        $Type : 'UI.ReferenceFacet',
        ID    : 'GeneratedFacet1',
        Label : 'General Information',
        Target: '@UI.FieldGroup#GeneratedGroup',
    }, ],
    UI.LineItem                  : [
        {
            $Type: 'UI.DataField',
            Label: 'ID',
            Value: ID,
        },
        {
            $Type: 'UI.DataField',
            Label: 'ObjectID',
            Value: ObjectID,
        },
        {
            $Type: 'UI.DataField',
            Label: 'Name',
            Value: Name,
        },
        {
            $Type : 'UI.DataFieldForAction',
            Action: 'userAddService.EntityContainer/syncLocation',
            Label : 'Synchronize'
        }
    ],
);


