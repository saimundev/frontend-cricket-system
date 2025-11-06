
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Info } from "lucide-react";

const RadioComponent = ({ value, onChange }: any) => {
  return (
    <RadioGroup
      value={value}
      onValueChange={onChange}
      defaultValue="option-one"
      className="flex gap-6"
    >
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="Public" id="public" />
        <Label htmlFor="public">Public</Label>
        <Tooltip>
          <TooltipTrigger>
            <Info className="h-4 w-4 text-muted-foreground" />
          </TooltipTrigger>
          <TooltipContent>
            <p>Visible to all users during signup</p>
          </TooltipContent>
        </Tooltip>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="Custom" id="custom" />
        <Label htmlFor="custom">Custom</Label>
        <Tooltip>
          <TooltipTrigger>
            <Info className="h-4 w-4 text-muted-foreground" />
          </TooltipTrigger>
          <TooltipContent>
            <p>Assigned to selected users only</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </RadioGroup>
  );
};

export default RadioComponent;
