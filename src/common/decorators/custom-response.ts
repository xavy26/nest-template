import { applyDecorators, Type } from "@nestjs/common";
import { ApiExtraModels, ApiOkResponse, getSchemaPath } from "@nestjs/swagger";
import { OkResponse } from "../dto/ok-response.dto";

export const ApiCustomResponse = <TModel extends Type<any>>(data: TModel) => {
  return applyDecorators(
    ApiExtraModels(OkResponse, data),
    ApiOkResponse({
      schema: {
        allOf: [
          { $ref: getSchemaPath(OkResponse) },
          {
            properties: {
              data: { $ref: getSchemaPath(data) }
            }
          },
        ],
      }
    }),
  );
}