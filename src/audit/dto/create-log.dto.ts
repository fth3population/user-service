import { LogEntityType } from '../enums/log-entity-type.enum';
import { LogAction } from '../enums/log-action.enum';

export class CreateLogDto {
  action: LogAction;
  entityType: LogEntityType;
  entityId: string;
  timestamp: string;
}
